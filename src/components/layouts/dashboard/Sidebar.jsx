import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers3,
  Tags,
  Building2,
  LucideScale,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
  Receipt,
  Wallet,
  BarChart3,
  FileText,
  Settings,
  ChevronRight,
  X,
  IndianRupee,
} from 'lucide-react';

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();

  const navigation = [
    // ===== Dashboard =====
    { section: 'Dashboard' },
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },

    // ===== Masters =====
    { section: 'Masters' },
    { name: 'Categories', to: '/categories', icon: Tags },
    { name: 'Brands', to: '/brands', icon: Building2 },
    { name: 'Units', to: '/units', icon: LucideScale },
    { name: 'Products', to: '/products', icon: Package },
    { name: 'Product Variants', to: '/product-variants', icon: Layers3 },
    { name: 'Warehouses', to: '/warehouses', icon: Warehouse },
    { name: 'Suppliers', to: '/suppliers', icon: Truck },
    { name: 'Customers', to: '/customers', icon: Users },

    // ===== Transactions =====
    { section: 'Transactions' },
    { name: 'Purchases', to: '/purchases', icon: ShoppingCart },
    { name: 'Sales', to: '/sales', icon: Receipt },
    { name: 'Expenses', to: '/expenses', icon: Wallet },
    { name: 'Incomes', to: '/incomes', icon: IndianRupee },

    // ===== Accounting =====
    { section: 'Accounting' },
    { name: 'Invoices', to: '/invoices', icon: FileText },
    { name: 'Ledger', to: '/ledger', icon: FileText },
    { name: 'Journal Entries', to: '/journal-entries', icon: FileText },

    // ===== Reports =====
    { section: 'Reports' },
    { name: 'Reports', to: '/reports', icon: BarChart3 },

    // ===== Settings =====
    { section: 'Settings' },
    { name: 'Settings', to: '/settings', icon: Settings },
  ];

  const isActive = (to) => location.pathname.startsWith(to);

  const renderNavigation = (onClick) =>
    navigation.map((item, index) => {
      if (item.section) {
        return (
          <div
            key={item.section + index}
            className="mt-4 mb-1 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold px-3"
          >
            {item.section}
          </div>
        );
      }

      const Icon = item.icon;
      const active = isActive(item.to);

      return (
        <Link
          key={item.name}
          to={item.to}
          onClick={onClick}
          className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all ${
            active
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
          }`}
        >
          <Icon
            className={`h-5 w-5 mr-3 flex-shrink-0 ${
              active ? 'text-white' : 'text-gray-500 dark:text-gray-400'
            }`}
          />
          {item.name}
          {active && <ChevronRight className="ml-auto h-4 w-4" />}
        </Link>
      );
    });

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col bg-white border-r border-gray-200 dark:bg-gray-900 dark:border-gray-700">
        <div className="flex flex-col flex-1 min-h-0">
          {/* Logo */}
          <div className="flex items-center h-16 px-6 border-b border-gray-200 dark:border-gray-700">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InventoryPro
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {renderNavigation()}
          </nav>

          {/* Bottom Section */}
          <div className="flex-shrink-0 border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <div className="font-semibold">John Doe</div>
              <div className="text-xs">Admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 dark:bg-gray-900 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo & Close Button */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-lg">
                <Package className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InventoryPro
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {renderNavigation(() => setSidebarOpen(false))}
          </nav>

          {/* Bottom Section */}
          <div className="flex-shrink-0 border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <div className="font-semibold">John Doe</div>
              <div className="text-xs">Admin</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
