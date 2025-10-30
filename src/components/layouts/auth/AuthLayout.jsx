import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Package, BarChart3, Shield, Zap, Users } from 'lucide-react';

function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-700 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-white p-2.5 rounded-xl shadow-lg">
              <Package className="h-8 w-8 text-blue-600" />
            </div>
            <span className="text-2xl font-bold text-white">
              InventoryPro
            </span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Streamline Your Inventory Management
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              Join thousands of businesses managing their inventory efficiently with our powerful SaaS platform.
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-4">
            {[
              { icon: BarChart3, text: 'Real-time inventory tracking and analytics' },
              { icon: Shield, text: 'Enterprise-grade security and data protection' },
              { icon: Zap, text: 'Lightning-fast performance at scale' },
              { icon: Users, text: 'Seamless team collaboration tools' }
            ].map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                  <feature.icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-white font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="relative z-10 grid grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold text-white mb-1">10K+</div>
            <div className="text-blue-100 text-sm">Active Users</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">99.9%</div>
            <div className="text-blue-100 text-sm">Uptime</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">24/7</div>
            <div className="text-blue-100 text-sm">Support</div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InventoryPro
              </span>
            </Link>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;