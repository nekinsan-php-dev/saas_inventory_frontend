import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  AlertTriangle,
  ArrowUpRight,
  MoreVertical
} from 'lucide-react';

function Dashboard() {
  const stats = [
    {
      name: 'Total Revenue',
      value: '$45,231',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      iconColor: 'text-green-600 dark:text-green-400'
    },
    {
      name: 'Total Orders',
      value: '1,234',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      iconColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      name: 'Products in Stock',
      value: '8,456',
      change: '-3.1%',
      changeType: 'negative',
      icon: Package,
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      iconColor: 'text-purple-600 dark:text-purple-400'
    },
    {
      name: 'Total Customers',
      value: '892',
      change: '+15.3%',
      changeType: 'positive',
      icon: Users,
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
      iconColor: 'text-orange-600 dark:text-orange-400'
    }
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Smith', product: 'Laptop Pro 15"', amount: '$1,299', status: 'Delivered', date: '2 hours ago' },
    { id: '#ORD-002', customer: 'Sarah Johnson', product: 'Wireless Mouse', amount: '$29', status: 'Processing', date: '4 hours ago' },
    { id: '#ORD-003', customer: 'Mike Davis', product: 'USB-C Cable', amount: '$19', status: 'Shipped', date: '6 hours ago' },
    { id: '#ORD-004', customer: 'Emily Brown', product: 'Keyboard Mechanical', amount: '$149', status: 'Delivered', date: '8 hours ago' },
    { id: '#ORD-005', customer: 'Chris Wilson', product: 'Monitor 27"', amount: '$399', status: 'Processing', date: '1 day ago' }
  ];

  const lowStockProducts = [
    { name: 'Wireless Headphones', sku: 'SKU-1234', stock: 5, reorder: 20 },
    { name: 'USB Flash Drive 64GB', sku: 'SKU-5678', stock: 3, reorder: 50 },
    { name: 'Phone Case Black', sku: 'SKU-9012', stock: 8, reorder: 30 },
    { name: 'Laptop Charger', sku: 'SKU-3456', stock: 2, reorder: 15 }
  ];

  const topProducts = [
    { name: 'Laptop Pro 15"', sales: 234, revenue: '$303,666', trend: '+12%' },
    { name: 'Wireless Mouse', sales: 189, revenue: '$5,481', trend: '+8%' },
    { name: 'USB-C Cable', sales: 156, revenue: '$2,964', trend: '+15%' },
    { name: 'Monitor 27"', sales: 98, revenue: '$39,102', trend: '+5%' }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'shipped':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Welcome back! Here's what's happening with your store.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Download Report
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg">
            Add Product
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.changeType === 'positive' ? TrendingUp : TrendingDown;
          
          return (
            <div key={stat.name} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg dark:hover:shadow-gray-900/50 transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
                <button className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.name}</p>
              <div className="flex items-end justify-between">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
                <div className={`flex items-center space-x-1 ${
                  stat.changeType === 'positive' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  <ChangeIcon className="h-4 w-4" />
                  <span className="text-sm font-semibold">{stat.change}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts & Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Orders</h2>
            <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center">
              View All
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase pb-3">Order ID</th>
                  <th className="text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase pb-3">Customer</th>
                  <th className="text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase pb-3">Product</th>
                  <th className="text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase pb-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="py-4 text-sm font-medium text-gray-900 dark:text-white">{order.id}</td>
                    <td className="py-4 text-sm text-gray-700 dark:text-gray-300">{order.customer}</td>
                    <td className="py-4 text-sm text-gray-700 dark:text-gray-300">{order.product}</td>
                    <td className="py-4 text-sm font-semibold text-gray-900 dark:text-white">{order.amount}</td>
                    <td className="py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products - Takes 1 column */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Top Products</h2>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{product.sales} sales</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{product.revenue}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium">{product.trend}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-orange-500 dark:text-orange-400" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Low Stock Alert</h2>
          </div>
          <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center">
            Manage Inventory
            <ArrowUpRight className="h-4 w-4 ml-1" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {lowStockProducts.map((product, index) => (
            <div key={index} className="border border-orange-200 dark:border-orange-900/50 bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">{product.name}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{product.sku}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Stock</p>
                  <p className="text-lg font-bold text-orange-600 dark:text-orange-400">{product.stock}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Reorder</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{product.reorder}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;