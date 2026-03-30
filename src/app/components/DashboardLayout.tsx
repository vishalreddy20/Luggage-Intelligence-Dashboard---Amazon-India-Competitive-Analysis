import { Outlet, Link, useLocation } from 'react-router';
import { BarChart3, Package, GitCompare, Lightbulb } from 'lucide-react';
import { cn } from './ui/utils';

export function DashboardLayout() {
  const location = useLocation();
  
  const navigation = [
    { name: 'Overview', path: '/', icon: BarChart3 },
    { name: 'Brand Comparison', path: '/comparison', icon: GitCompare },
    { name: 'Product Drilldown', path: '/products', icon: Package },
    { name: 'Agent Insights', path: '/insights', icon: Lightbulb }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">Luggage Intelligence Dashboard</h1>
                <p className="text-xs text-gray-500">Amazon India Competitive Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                Live Data
              </div>
              <div className="text-gray-400">|</div>
              <div>Last updated: Mar 29, 2026</div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                    isActive
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
