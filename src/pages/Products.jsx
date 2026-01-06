import { useState, useMemo, useEffect } from 'react'
import { Search, Plus, Edit, Trash2, Package, Download, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { useToast } from '../contexts/ToastContext'
import { products } from '../data/mockData'
import { exportToCSV, exportToPDF } from '../utils/exportUtils'
import './Products.css'

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const { showToast } = useToast()

  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category))]
  }, [])

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === 'all' || product.status === filterStatus
      const matchesCategory = filterCategory === 'all' || product.category === filterCategory
      return matchesSearch && matchesStatus && matchesCategory
    })

    // Aplicar ordenamiento
    if (sortConfig.key) {
      filtered = [...filtered].sort((a, b) => {
        let aValue = a[sortConfig.key]
        let bValue = b[sortConfig.key]

        // Manejar diferentes tipos de datos
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase()
          bValue = bValue.toLowerCase()
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1
        }
        return 0
      })
    }

    return filtered
  }, [searchTerm, filterStatus, filterCategory, sortConfig])

  // Calcular paginación
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  // Resetear página cuando cambian los filtros
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, filterStatus, filterCategory])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(value)
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { label: 'Activo', class: 'status-active' },
      out_of_stock: { label: 'Sin Stock', class: 'status-out' },
      low_stock: { label: 'Stock Bajo', class: 'status-low' }
    }
    const config = statusConfig[status] || statusConfig.active
    return <span className={`status-badge ${config.class}`}>{config.label}</span>
  }

  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown size={14} />
    }
    return sortConfig.direction === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />
  }

  const handleEdit = (productId) => {
    showToast(`Editando producto #${productId}`, 'info')
  }

  const handleDelete = (productId) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      showToast(`Producto #${productId} eliminado`, 'success')
    }
  }

  const handleExportCSV = () => {
    try {
      const exportData = filteredProducts.map(p => ({
        ID: p.id,
        Nombre: p.name,
        Categoría: p.category,
        Precio: p.price,
        Stock: p.stock,
        Ventas: p.sales,
        Ingresos: p.revenue,
        Estado: p.status === 'active' ? 'Activo' : p.status === 'out_of_stock' ? 'Sin Stock' : 'Stock Bajo'
      }))
      exportToCSV(exportData, 'productos')
      showToast('Datos exportados a CSV correctamente', 'success')
    } catch (error) {
      showToast('Error al exportar a CSV', 'error')
    }
  }

  const handleExportPDF = async () => {
    try {
      const exportData = filteredProducts.map(p => ({
        ID: p.id,
        Nombre: p.name,
        Categoría: p.category,
        Precio: formatCurrency(p.price),
        Stock: p.stock,
        Ventas: p.sales,
        Ingresos: formatCurrency(p.revenue),
        Estado: p.status === 'active' ? 'Activo' : p.status === 'out_of_stock' ? 'Sin Stock' : 'Stock Bajo'
      }))
      await exportToPDF(exportData, 'productos', 'Reporte de Productos')
      showToast('Datos exportados correctamente. Usa "Imprimir a PDF" en el navegador.', 'info')
    } catch (error) {
      showToast('Error al exportar', 'error')
    }
  }

  const handlePageChange = (newPage) => {
    setCurrentPage(Math.max(1, Math.min(newPage, totalPages)))
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <div>
          <h1>Productos</h1>
          <p>Gestiona tu catálogo de productos</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div className="export-buttons">
            <button className="btn-secondary" onClick={handleExportCSV} title="Exportar CSV">
              <Download size={18} />
              <span>CSV</span>
            </button>
            <button className="btn-secondary" onClick={handleExportPDF} title="Exportar PDF">
              <Download size={18} />
              <span>PDF</span>
            </button>
          </div>
          <button className="btn-primary">
            <Plus size={20} />
            <span>Nuevo Producto</span>
          </button>
        </div>
      </div>

      <div className="products-stats">
        <div className="stat-box">
          <div className="stat-box-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
            <Package size={24} />
          </div>
          <div>
            <p className="stat-box-label">Total Productos</p>
            <p className="stat-box-value">{products.length}</p>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-box-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <Package size={24} />
          </div>
          <div>
            <p className="stat-box-label">Activos</p>
            <p className="stat-box-value">
              {products.filter(p => p.status === 'active').length}
            </p>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-box-icon" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
            <Package size={24} />
          </div>
          <div>
            <p className="stat-box-label">Sin Stock</p>
            <p className="stat-box-value">
              {products.filter(p => p.status === 'out_of_stock').length}
            </p>
          </div>
        </div>
      </div>

      <div className="products-filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="all">Todos los estados</option>
          <option value="active">Activo</option>
          <option value="out_of_stock">Sin Stock</option>
          <option value="low_stock">Stock Bajo</option>
        </select>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="filter-select"
        >
          <option value="all">Todas las categorías</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select
          value={itemsPerPage}
          onChange={(e) => {
            setItemsPerPage(Number(e.target.value))
            setCurrentPage(1)
          }}
          className="filter-select"
        >
          <option value="5">5 por página</option>
          <option value="10">10 por página</option>
          <option value="20">20 por página</option>
          <option value="50">50 por página</option>
        </select>
      </div>

      <div className="products-table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>
                <button className="sortable-header" onClick={() => handleSort('id')}>
                  ID {getSortIcon('id')}
                </button>
              </th>
              <th>
                <button className="sortable-header" onClick={() => handleSort('name')}>
                  Nombre {getSortIcon('name')}
                </button>
              </th>
              <th>
                <button className="sortable-header" onClick={() => handleSort('category')}>
                  Categoría {getSortIcon('category')}
                </button>
              </th>
              <th>
                <button className="sortable-header" onClick={() => handleSort('price')}>
                  Precio {getSortIcon('price')}
                </button>
              </th>
              <th>
                <button className="sortable-header" onClick={() => handleSort('stock')}>
                  Stock {getSortIcon('stock')}
                </button>
              </th>
              <th>
                <button className="sortable-header" onClick={() => handleSort('sales')}>
                  Ventas {getSortIcon('sales')}
                </button>
              </th>
              <th>
                <button className="sortable-header" onClick={() => handleSort('revenue')}>
                  Ingresos {getSortIcon('revenue')}
                </button>
              </th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty-state">
                  No se encontraron productos
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product) => (
                <tr key={product.id}>
                  <td className="product-id">#{product.id}</td>
                  <td className="product-name">{product.name}</td>
                  <td className="product-category">{product.category}</td>
                  <td className="product-price">{formatCurrency(product.price)}</td>
                  <td className="product-stock">
                    <span className={product.stock === 0 ? 'stock-zero' : product.stock < 20 ? 'stock-low' : ''}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="product-sales">{product.sales}</td>
                  <td className="product-revenue">{formatCurrency(product.revenue)}</td>
                  <td>{getStatusBadge(product.status)}</td>
                  <td className="product-actions">
                    <button
                      className="action-btn action-edit"
                      onClick={() => handleEdit(product.id)}
                      title="Editar"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="action-btn action-delete"
                      onClick={() => handleDelete(product.id)}
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="products-footer">
        <div className="pagination-info">
          <p>
            Mostrando {startIndex + 1} - {Math.min(endIndex, filteredProducts.length)} de {filteredProducts.length} productos
          </p>
        </div>
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={18} />
            <span>Anterior</span>
          </button>
          <div className="pagination-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => {
                // Mostrar primera, última, actual y adyacentes
                return page === 1 || 
                       page === totalPages || 
                       (page >= currentPage - 1 && page <= currentPage + 1)
              })
              .map((page, index, array) => {
                // Agregar elipsis si hay gap
                const showEllipsis = index > 0 && page - array[index - 1] > 1
                return (
                  <span key={page}>
                    {showEllipsis && <span className="pagination-ellipsis">...</span>}
                    <button
                      className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  </span>
                )
              })}
          </div>
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <span>Siguiente</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Products
