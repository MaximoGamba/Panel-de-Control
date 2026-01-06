import { useMemo } from 'react'
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Activity,
  ArrowUp,
  ArrowDown,
  ShoppingCart,
  AlertTriangle,
  Package,
  Percent
} from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts'
import { dashboardStats, salesData, recentOrders, products, revenueByCategory } from '../data/mockData'
import './Dashboard.css'

const StatCard = ({ title, value, change, icon: Icon, trend }) => {
  const isPositive = change >= 0
  return (
    <div className="stat-card">
      <div className="stat-header">
        <div className="stat-icon" style={{ background: `var(--${title.toLowerCase()}-bg)` }}>
          <Icon size={24} />
        </div>
        <div className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      <div className="stat-content">
        <h3 className="stat-title">{title}</h3>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  )
}

const Dashboard = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(value)
  }

  const formatNumber = (value) => {
    return new Intl.NumberFormat('es-ES').format(value)
  }

  // Calcular top productos más vendidos
  const topProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5)
      .map(p => ({
        name: p.name,
        sales: p.sales,
        revenue: p.revenue
      }))
  }, [])

  // Productos con bajo stock
  const lowStockProducts = useMemo(() => {
    return products
      .filter(p => p.stock < 20 && p.stock > 0)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 5)
  }, [])

  // Calcular total de ingresos por categoría para el porcentaje
  const totalRevenue = revenueByCategory.reduce((sum, cat) => sum + cat.revenue, 0)
  const categoryDataWithPercent = revenueByCategory.map(cat => ({
    ...cat,
    percent: ((cat.revenue / totalRevenue) * 100).toFixed(1)
  }))

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Bienvenido de vuelta, aquí está el resumen de tu negocio</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Revenue"
          value={formatCurrency(dashboardStats.totalRevenue)}
          change={dashboardStats.revenueChange}
          icon={DollarSign}
        />
        <StatCard
          title="Subscriptions"
          value={formatNumber(dashboardStats.subscriptions)}
          change={dashboardStats.subscriptionsChange}
          icon={Users}
        />
        <StatCard
          title="Sales"
          value={`${dashboardStats.sales}%`}
          change={dashboardStats.salesChange}
          icon={TrendingUp}
        />
        <StatCard
          title="Active"
          value={formatNumber(dashboardStats.activeNow)}
          change={dashboardStats.activeChange}
          icon={Activity}
        />
        <StatCard
          title="AOV"
          value={formatCurrency(dashboardStats.averageOrderValue)}
          change={dashboardStats.aovChange}
          icon={ShoppingCart}
        />
        <StatCard
          title="Growth"
          value={`${dashboardStats.monthlyGrowth}%`}
          change={dashboardStats.growthChange}
          icon={Percent}
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Ventas y Ingresos</h3>
            <p>Últimos 12 meses</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  color: 'var(--text-primary)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="sales" 
                stroke="#6366f1" 
                fillOpacity={1} 
                fill="url(#colorSales)" 
                name="Ventas"
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8b5cf6" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                name="Ingresos"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Ingresos por Categoría</h3>
            <p>Distribución de ingresos</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryDataWithPercent}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${percent}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="revenue"
              >
                {categoryDataWithPercent.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => formatCurrency(value)}
                contentStyle={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  color: 'var(--text-primary)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dashboard-grid-3">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Ventas Mensuales</h3>
            <p>Comparativa mensual</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--bg-primary)', 
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  color: 'var(--text-primary)'
                }}
              />
              <Bar dataKey="sales" fill="#6366f1" radius={[8, 8, 0, 0]} name="Ventas" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Top 5 Productos</h3>
            <p>Más vendidos</p>
          </div>
          <div className="top-products-list">
            {topProducts.map((product, index) => (
              <div key={index} className="top-product-item">
                <div className="top-product-rank">#{index + 1}</div>
                <div className="top-product-info">
                  <div className="top-product-name">{product.name}</div>
                  <div className="top-product-stats">
                    <span className="top-product-sales">{product.sales} ventas</span>
                    <span className="top-product-revenue">{formatCurrency(product.revenue)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card alert-card">
          <div className="chart-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertTriangle size={20} color="var(--warning)" />
              <h3>Stock Bajo</h3>
            </div>
            <p>Requieren atención</p>
          </div>
          {lowStockProducts.length === 0 ? (
            <div className="no-alerts">
              <Package size={48} color="var(--success)" />
              <p>Todo el stock está en orden</p>
            </div>
          ) : (
            <div className="low-stock-list">
              {lowStockProducts.map((product) => (
                <div key={product.id} className="low-stock-item">
                  <div className="low-stock-info">
                    <div className="low-stock-name">{product.name}</div>
                    <div className="low-stock-category">{product.category}</div>
                  </div>
                  <div className="low-stock-badge">
                    <span className={`stock-indicator ${product.stock < 10 ? 'critical' : 'warning'}`}>
                      {product.stock} unidades
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="recent-orders-card">
        <div className="chart-header">
          <h3>Órdenes Recientes</h3>
          <p>Últimas 5 transacciones</p>
        </div>
        <div className="orders-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Producto</th>
                <th>Monto</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td className="order-amount">{formatCurrency(order.amount)}</td>
                  <td>
                    <span className={`order-status order-status-${order.status}`}>
                      {order.status === 'completed' ? 'Completado' : 
                       order.status === 'pending' ? 'Pendiente' : 
                       'Procesando'}
                    </span>
                  </td>
                  <td>{new Date(order.date).toLocaleDateString('es-ES')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
