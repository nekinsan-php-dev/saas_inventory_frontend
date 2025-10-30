import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Package, ChevronDown } from 'lucide-react';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InventoryPro
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Features
            </Link>
            <Link to="/pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Pricing
            </Link>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Solutions
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-100">
                <Link to="/retail" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Retail
                </Link>
                <Link to="/warehouse" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Warehouse
                </Link>
                <Link to="/manufacturing" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  Manufacturing
                </Link>
              </div>
            </div>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              About
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-gray-700 hover:text-blue-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-1 border-t border-gray-100 mt-2">
            <Link
              to="/features"
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
            >
              Pricing
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
            >
              About
            </Link>
            <div className="pt-4 space-y-2 border-t border-gray-100 mt-2">
              <Link
                to="/login"
                className="block px-3 py-2 text-center text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="block px-3 py-2 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;