# Admin Dashboard Demo

Un panel de administración moderno y profesional construido con React + Vite, diseñado con estética tipo SaaS.

## 🚀 Características

- **Layout Profesional**: Sidebar colapsable y header responsive
- **Dashboard Completo**: Métricas, gráficos interactivos y tabla de órdenes recientes
- **Gestión de Productos**: Tabla completa con búsqueda, filtros y acciones
- **Login Simulado**: Sistema de autenticación demo sin backend
- **Diseño Moderno**: Estética tipo SaaS con gradientes y animaciones suaves
- **Modo Oscuro/Claro**: Toggle para cambiar entre temas con persistencia
- **Notificaciones Toast**: Sistema de notificaciones elegante y no intrusivo
- **Paginación**: Tabla de productos con paginación configurable
- **Ordenamiento**: Ordenamiento por columnas (ascendente/descendente)
- **Exportación**: Exportar datos a CSV y PDF
- **Responsive**: Totalmente adaptable a dispositivos móviles
- **Datos Mock**: Todos los datos provienen de archivos JavaScript locales

## 📦 Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **React Router** - Navegación
- **Recharts** - Gráficos y visualizaciones
- **Lucide React** - Iconos modernos
- **CSS Puro** - Estilos personalizados sin frameworks

## 🛠️ Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Layout.jsx      # Layout principal con sidebar y header
│   ├── Sidebar.jsx     # Barra lateral de navegación
│   ├── Header.jsx      # Barra superior
│   ├── Toast.jsx       # Componente de notificación
│   ├── ToastContainer.jsx # Contenedor de notificaciones
│   └── *.css           # Estilos de componentes
├── pages/              # Páginas principales
│   ├── Login.jsx       # Página de login
│   ├── Dashboard.jsx   # Dashboard principal
│   ├── Products.jsx    # Gestión de productos
│   └── *.css           # Estilos de páginas
├── contexts/           # Contextos de React
│   ├── ThemeContext.jsx # Contexto para modo oscuro/claro
│   └── ToastContext.jsx # Contexto para notificaciones
├── utils/              # Utilidades
│   └── exportUtils.js  # Funciones para exportar datos
├── data/               # Datos mock
│   └── mockData.js     # Datos hardcodeados
├── App.jsx             # Componente raíz con rutas
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🎨 Características de Diseño

- **Paleta de Colores**: Gradientes modernos con índigo y púrpura
- **Tipografía**: Sistema de fuentes nativas del sistema
- **Espaciado**: Sistema consistente de espaciado
- **Sombras**: Efectos de profundidad sutiles
- **Transiciones**: Animaciones suaves en interacciones
- **Responsive**: Breakpoints para móvil, tablet y desktop

## 🔐 Login Demo

El sistema de login es completamente simulado. Puedes ingresar con cualquier email y contraseña para acceder al dashboard.

## 📊 Datos Mock

Todos los datos están hardcodeados en `src/data/mockData.js`:
- Estadísticas del dashboard
- Datos de ventas e ingresos
- Catálogo de productos
- Órdenes recientes

## 🎯 Funcionalidades

### Dashboard
- **6 tarjetas de métricas principales** con indicadores de tendencia:
  - Revenue (Ingresos totales)
  - Subscriptions (Suscripciones)
  - Sales (Ventas)
  - Active (Usuarios activos)
  - AOV (Valor promedio de pedido) ⭐ NUEVO
  - Growth (Tasa de crecimiento mensual) ⭐ NUEVO
- **Gráfico de área** para ventas e ingresos (últimos 12 meses)
- **Gráfico de pie** para ingresos por categoría ⭐ NUEVO
- **Gráfico de barras** para ventas mensuales
- **Top 5 productos más vendidos** con ranking visual ⭐ NUEVO
- **Alertas de stock bajo** con productos que requieren atención ⭐ NUEVO
- Tabla de órdenes recientes con estados

### Productos
- Tabla completa con todos los productos
- **Búsqueda avanzada** por nombre o categoría
- **Filtros múltiples** por estado y categoría
- **Paginación** configurable (5, 10, 20, 50 por página)
- **Ordenamiento** por cualquier columna (ascendente/descendente)
- **Exportación** a CSV y PDF
- Estadísticas rápidas
- Acciones de editar y eliminar con notificaciones

### Sistema de Notificaciones
- Notificaciones toast elegantes
- 4 tipos: éxito, error, advertencia, información
- Auto-cierre después de 5 segundos
- Posición fija en la esquina superior derecha

### Modo Oscuro
- Toggle en el header para cambiar entre temas
- Persistencia en localStorage
- Transiciones suaves entre temas
- Paleta de colores optimizada para ambos modos

## 🚀 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

## 🌐 Deploy a GitHub Pages

El proyecto está configurado para desplegarse automáticamente en GitHub Pages.

### Deploy Automático (Recomendado)

1. **Habilita GitHub Pages en tu repositorio:**
   - Ve a Settings → Pages
   - En "Source", selecciona "GitHub Actions"

2. **El workflow se ejecutará automáticamente:**
   - Cada vez que hagas push a la rama `main`
   - El proyecto se desplegará automáticamente

3. **Tu sitio estará disponible en:**
   - `https://maximogamba.github.io/Panel-de-Control/`

### Deploy Manual

Si prefieres hacer el deploy manualmente:

```bash
# Instala gh-pages (solo la primera vez)
npm install --save-dev gh-pages

# Haz el build y deploy
npm run deploy
```

### Notas Importantes

- El proyecto está configurado con el base path `/Panel-de-Control/`
- Las rutas funcionan correctamente gracias a la configuración de `basename` en React Router
- El workflow de GitHub Actions se ejecuta automáticamente en cada push a `main`
- **Repositorio:** https://github.com/MaximoGamba/Panel-de-Control

## 📝 Notas

- Este es un proyecto DEMO, no conecta a ningún backend
- Todos los datos son estáticos y se resetean al recargar
- Las acciones de editar/eliminar solo muestran alertas
- El login guarda el estado en localStorage

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo y demostrativo.

