import { Card } from './ui/card';
import { brands, products, productSentiments } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, ZAxis, Cell } from 'recharts';
import { TrendingUp, Package, MessageSquare, DollarSign, Award, Target } from 'lucide-react';

export function Overview() {
  const totalBrands = brands.length;
  const totalProducts = products.length;
  const totalReviews = brands.reduce((sum, brand) => sum + brand.totalReviews, 0);
  const avgSentiment = brands.reduce((sum, brand) => sum + brand.sentimentScore, 0) / brands.length;
  const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / products.length;
  const avgDiscount = products.reduce((sum, p) => sum + p.discount, 0) / products.length;
  
  // Prepare chart data
  const priceComparisonData = brands.map(brand => ({
    name: brand.name,
    avgPrice: brand.avgPrice,
    avgDiscount: brand.avgDiscount
  }));
  
  const sentimentRatingData = brands.map(brand => ({
    name: brand.name,
    sentiment: (brand.sentimentScore * 100).toFixed(0),
    rating: brand.avgRating
  }));
  
  // Value for money scatter (price vs sentiment)
  const valueScatterData = brands.map(brand => ({
    name: brand.name,
    price: brand.avgPrice,
    sentiment: brand.sentimentScore * 100,
    reviews: brand.totalReviews,
    positioning: brand.positioning
  }));
  
  const positioningColors: Record<string, string> = {
    premium: '#8b5cf6',
    'mid-range': '#3b82f6',
    budget: '#10b981'
  };
  
  const statsCards = [
    { label: 'Brands Tracked', value: totalBrands, icon: Target, color: 'bg-blue-500' },
    { label: 'Products Analyzed', value: totalProducts, icon: Package, color: 'bg-purple-500' },
    { label: 'Reviews Analyzed', value: totalReviews.toLocaleString(), icon: MessageSquare, color: 'bg-green-500' },
    { label: 'Avg Sentiment', value: `${(avgSentiment * 100).toFixed(0)}%`, icon: Award, color: 'bg-yellow-500' },
    { label: 'Avg Price', value: `₹${avgPrice.toFixed(0)}`, icon: DollarSign, color: 'bg-pink-500' },
    { label: 'Avg Discount', value: `${avgDiscount.toFixed(0)}%`, icon: TrendingUp, color: 'bg-indigo-500' }
  ];
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-1">Comprehensive view of luggage brand performance on Amazon India</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Price & Discount Comparison */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Price & Discount by Brand</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priceComparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" key="cart-grid-1" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} key="x-axis-1" />
              <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" key="y-axis-left-1" />
              <YAxis yAxisId="right" orientation="right" stroke="#10b981" key="y-axis-right-1" />
              <Tooltip key="tooltip-1" />
              <Legend key="legend-1" />
              <Bar yAxisId="left" dataKey="avgPrice" fill="#3b82f6" name="Avg Price (₹)" radius={[4, 4, 0, 0]} key="price-bar" />
              <Bar yAxisId="right" dataKey="avgDiscount" fill="#10b981" name="Avg Discount (%)" radius={[4, 4, 0, 0]} key="discount-bar" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        
        {/* Sentiment vs Rating */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Sentiment Score vs Star Rating</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sentimentRatingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" key="cart-grid-2" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} key="x-axis-2" />
              <YAxis yAxisId="left" domain={[0, 100]} key="y-axis-left-2" />
              <YAxis yAxisId="right" orientation="right" domain={[0, 5]} key="y-axis-right-2" />
              <Tooltip key="tooltip-2" />
              <Legend key="legend-2" />
              <Bar yAxisId="left" dataKey="sentiment" fill="#8b5cf6" name="Sentiment Score" radius={[4, 4, 0, 0]} key="sentiment-bar" />
              <Bar yAxisId="right" dataKey="rating" fill="#f59e0b" name="Star Rating" radius={[4, 4, 0, 0]} key="rating-bar" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      
      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Value for Money Analysis */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Value for Money Analysis</h3>
          <p className="text-sm text-gray-600 mb-4">Price vs Sentiment (bubble size = review volume)</p>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" dataKey="price" name="Price" unit="₹" />
              <YAxis type="number" dataKey="sentiment" name="Sentiment" domain={[0, 100]} />
              <ZAxis type="number" dataKey="reviews" range={[100, 1000]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={valueScatterData} fill="#8884d8">
                {valueScatterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={positioningColors[entry.positioning]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-gray-600">Premium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-gray-600">Mid-range</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-gray-600">Budget</span>
            </div>
          </div>
        </Card>
        
        {/* Market Positioning */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Market Positioning Summary</h3>
          <div className="space-y-4">
            {brands.sort((a, b) => b.sentimentScore - a.sentimentScore).map((brand) => (
              <div key={brand.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">{brand.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      brand.positioning === 'premium' ? 'bg-purple-100 text-purple-700' :
                      brand.positioning === 'mid-range' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {brand.positioning}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {(brand.sentimentScore * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    style={{ width: `${brand.sentimentScore * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>₹{brand.avgPrice.toLocaleString()}</span>
                  <span>{brand.avgDiscount}% off</span>
                  <span>★ {brand.avgRating}</span>
                  <span>{(brand.totalReviews / 1000).toFixed(1)}K reviews</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      
      {/* Quick Insights */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <div className="text-sm font-medium text-gray-900 mb-1">Top Performer</div>
            <div className="text-lg font-bold text-blue-600">American Tourister</div>
            <div className="text-xs text-gray-600 mt-1">Highest sentiment (75%) with premium positioning</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-green-100">
            <div className="text-sm font-medium text-gray-900 mb-1">Best Value</div>
            <div className="text-lg font-bold text-green-600">Safari</div>
            <div className="text-xs text-gray-600 mt-1">Strong sentiment (68%) at mid-range pricing</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-amber-100">
            <div className="text-sm font-medium text-gray-900 mb-1">High Volume</div>
            <div className="text-lg font-bold text-amber-600">American Tourister</div>
            <div className="text-xs text-gray-600 mt-1">12.4K reviews - strong market presence</div>
          </div>
        </div>
      </Card>
    </div>
  );
}