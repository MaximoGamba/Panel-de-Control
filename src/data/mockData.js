// Datos mock para el dashboard

export const dashboardStats = {
  totalRevenue: 45231.89,
  subscriptions: 2350,
  sales: 12.5,
  activeNow: 573,
  revenueChange: 20.1,
  subscriptionsChange: 180,
  salesChange: 19,
  activeChange: 201,
  averageOrderValue: 192.45,
  aovChange: 8.3,
  monthlyGrowth: 15.2,
  growthChange: 2.1
};

export const salesData = [
  { month: 'Ene', sales: 4000, revenue: 2400 },
  { month: 'Feb', sales: 3000, revenue: 1398 },
  { month: 'Mar', sales: 2000, revenue: 9800 },
  { month: 'Abr', sales: 2780, revenue: 3908 },
  { month: 'May', sales: 1890, revenue: 4800 },
  { month: 'Jun', sales: 2390, revenue: 3800 },
  { month: 'Jul', sales: 3490, revenue: 4300 },
  { month: 'Ago', sales: 4200, revenue: 5100 },
  { month: 'Sep', sales: 3800, revenue: 4900 },
  { month: 'Oct', sales: 4500, revenue: 5600 },
  { month: 'Nov', sales: 5200, revenue: 6200 },
  { month: 'Dic', sales: 5800, revenue: 6800 },
];

export const products = [
  {
    id: 1,
    name: 'Laptop Pro 15"',
    category: 'Electrónica',
    price: 1299.99,
    stock: 45,
    status: 'active',
    sales: 234,
    revenue: 304397.66
  },
  {
    id: 2,
    name: 'Mouse Inalámbrico Premium',
    category: 'Accesorios',
    price: 79.99,
    stock: 120,
    status: 'active',
    sales: 567,
    revenue: 45357.33
  },
  {
    id: 3,
    name: 'Teclado Mecánico RGB',
    category: 'Accesorios',
    price: 149.99,
    stock: 89,
    status: 'active',
    sales: 312,
    revenue: 46796.88
  },
  {
    id: 4,
    name: 'Monitor 4K 27"',
    category: 'Electrónica',
    price: 449.99,
    stock: 23,
    status: 'active',
    sales: 145,
    revenue: 65248.55
  },
  {
    id: 5,
    name: 'Auriculares Bluetooth',
    category: 'Audio',
    price: 199.99,
    stock: 67,
    status: 'active',
    sales: 423,
    revenue: 84596.77
  },
  {
    id: 6,
    name: 'Webcam HD 1080p',
    category: 'Accesorios',
    price: 89.99,
    stock: 0,
    status: 'out_of_stock',
    sales: 289,
    revenue: 26007.11
  },
  {
    id: 7,
    name: 'Tablet 10"',
    category: 'Electrónica',
    price: 329.99,
    stock: 34,
    status: 'active',
    sales: 198,
    revenue: 65338.02
  },
  {
    id: 8,
    name: 'Cargador USB-C',
    category: 'Accesorios',
    price: 29.99,
    stock: 200,
    status: 'active',
    sales: 892,
    revenue: 26750.08
  },
  {
    id: 9,
    name: 'SSD 1TB NVMe',
    category: 'Almacenamiento',
    price: 119.99,
    stock: 56,
    status: 'active',
    sales: 445,
    revenue: 53395.55
  },
  {
    id: 10,
    name: 'Router WiFi 6',
    category: 'Redes',
    price: 179.99,
    stock: 12,
    status: 'low_stock',
    sales: 167,
    revenue: 30058.33
  },
  {
    id: 11,
    name: 'Micrófono USB',
    category: 'Audio',
    price: 99.99,
    stock: 78,
    status: 'active',
    sales: 334,
    revenue: 33396.66
  },
  {
    id: 12,
    name: 'Hub USB-C 7 puertos',
    category: 'Accesorios',
    price: 69.99,
    stock: 45,
    status: 'active',
    sales: 278,
    revenue: 19457.22
  }
];

export const recentOrders = [
  {
    id: 'ORD-001',
    customer: 'Juan Pérez',
    product: 'Laptop Pro 15"',
    amount: 1299.99,
    status: 'completed',
    date: '2024-01-15'
  },
  {
    id: 'ORD-002',
    customer: 'María García',
    product: 'Mouse Inalámbrico Premium',
    amount: 79.99,
    status: 'pending',
    date: '2024-01-15'
  },
  {
    id: 'ORD-003',
    customer: 'Carlos López',
    product: 'Teclado Mecánico RGB',
    amount: 149.99,
    status: 'completed',
    date: '2024-01-14'
  },
  {
    id: 'ORD-004',
    customer: 'Ana Martínez',
    product: 'Monitor 4K 27"',
    amount: 449.99,
    status: 'processing',
    date: '2024-01-14'
  },
  {
    id: 'ORD-005',
    customer: 'Luis Rodríguez',
    product: 'Auriculares Bluetooth',
    amount: 199.99,
    status: 'completed',
    date: '2024-01-13'
  }
];

// Ingresos por categoría
export const revenueByCategory = [
  { category: 'Electrónica', revenue: 435000, color: '#6366f1' },
  { category: 'Accesorios', revenue: 185000, color: '#8b5cf6' },
  { category: 'Audio', revenue: 118000, color: '#10b981' },
  { category: 'Almacenamiento', revenue: 53400, color: '#f59e0b' },
  { category: 'Redes', revenue: 30058, color: '#ef4444' }
];

