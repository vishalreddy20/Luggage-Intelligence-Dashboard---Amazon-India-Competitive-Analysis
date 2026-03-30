import { useState, useMemo } from 'react';
import { Card } from './ui/card';
import { brands, products, productSentiments } from '../data/mockData';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowUpDown, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Badge } from './ui/badge';

export function BrandComparison() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([
    'American Tourister',
    'Safari',
    'Skybags'
  ]);
  const [sortField, setSortField] = useState<'avgPrice' | 'avgDiscount' | 'avgRating' | 'sentimentScore'>('sentimentScore');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  
  const toggleBrand = (brandName: string) => {
    if (selectedBrands.includes(brandName)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brandName));
    } else {
      setSelectedBrands([...selectedBrands, brandName]);
    }
  };
  
  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };
  
  const sortedBrands = useMemo(() => {
    return [...brands].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [sortField, sortDirection]);
  
  // Calculate aspect-level sentiment averages for selected brands
  const aspectData = useMemo(() => {
    const aspects = ['wheels', 'handle', 'material', 'zipper', 'size', 'durability'] as const;
    
    return aspects.map(aspect => {
      const dataPoint: any = { aspect: aspect.charAt(0).toUpperCase() + aspect.slice(1) };
      
      selectedBrands.forEach(brandName => {
        const brandProducts = products.filter(p => p.brand === brandName);
        const sentiments = brandProducts
          .map(p => productSentiments.find(s => s.productId === p.id))
          .filter(Boolean);
        
        const avgScore = sentiments.length > 0
          ? sentiments.reduce((sum, s) => sum + (s?.aspects[aspect] || 0), 0) / sentiments.length
          : 0;
        
        dataPoint[brandName] = ((avgScore + 1) / 2 * 100).toFixed(0); // Convert -1 to 1 scale to 0-100
      });
      
      return dataPoint;
    });
  }, [selectedBrands]);
  
  // Get top themes for selected brands
  const getTopThemes = (brandName: string) => {
    const brandProducts = products.filter(p => p.brand === brandName);
    const brandSentiments = brandProducts
      .map(p => productSentiments.find(s => s.productId === p.id))
      .filter(Boolean);
    
    const positiveThemes = new Map<string, number>();
    const negativeThemes = new Map<string, number>();
    
    brandSentiments.forEach(sentiment => {
      sentiment?.positiveThemes?.forEach(theme => {
        positiveThemes.set(theme.theme, (positiveThemes.get(theme.theme) || 0) + theme.count);
      });
      sentiment?.negativeThemes?.forEach(theme => {
        negativeThemes.set(theme.theme, (negativeThemes.get(theme.theme) || 0) + theme.count);
      });
    });
    
    const topPositive = Array.from(positiveThemes.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    const topNegative = Array.from(negativeThemes.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    
    return { positive: topPositive, negative: topNegative };
  };
  
  const brandColors: Record<string, string> = {
    'Safari': '#3b82f6',
    'Skybags': '#10b981',
    'American Tourister': '#8b5cf6',
    'VIP': '#f59e0b',
    'Aristocrat': '#ef4444',
    'Nasher Miles': '#ec4899'
  };
  
  const getTrendIcon = (value: number, threshold: number) => {
    if (value > threshold) return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (value < threshold) return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Brand Comparison</h2>
        <p className="text-gray-600 mt-1">Compare multiple brands side-by-side across key metrics</p>
      </div>
      
      {/* Brand Selection */}
      <Card className="p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Select Brands to Compare</h3>
        <div className="flex flex-wrap gap-2">
          {brands.map(brand => (
            <button
              key={brand.name}
              onClick={() => toggleBrand(brand.name)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedBrands.includes(brand.name)
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </Card>
      
      {selectedBrands.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-gray-500">Please select at least one brand to compare</p>
        </Card>
      ) : (
        <>
          {/* Comparison Table */}
          <Card className="p-6 overflow-x-auto">
            <h3 className="font-semibold text-gray-900 mb-4">Key Metrics Comparison</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4">
                    <button
                      onClick={() => handleSort('avgPrice')}
                      className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                    >
                      Brand <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-center py-3 px-4">
                    <button
                      onClick={() => handleSort('avgPrice')}
                      className="flex items-center gap-2 justify-center hover:text-blue-600 transition-colors"
                    >
                      Avg Price <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-center py-3 px-4">
                    <button
                      onClick={() => handleSort('avgDiscount')}
                      className="flex items-center gap-2 justify-center hover:text-blue-600 transition-colors"
                    >
                      Avg Discount <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-center py-3 px-4">
                    <button
                      onClick={() => handleSort('avgRating')}
                      className="flex items-center gap-2 justify-center hover:text-blue-600 transition-colors"
                    >
                      Avg Rating <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-center py-3 px-4">Review Count</th>
                  <th className="text-center py-3 px-4">
                    <button
                      onClick={() => handleSort('sentimentScore')}
                      className="flex items-center gap-2 justify-center hover:text-blue-600 transition-colors"
                    >
                      Sentiment <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="text-center py-3 px-4">Positioning</th>
                </tr>
              </thead>
              <tbody>
                {sortedBrands
                  .filter(brand => selectedBrands.includes(brand.name))
                  .map(brand => (
                    <tr key={brand.name} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: brandColors[brand.name] }}
                          />
                          <span className="font-medium text-gray-900">{brand.name}</span>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <div className="flex items-center justify-center gap-2">
                          ₹{brand.avgPrice.toLocaleString()}
                          {getTrendIcon(brand.avgPrice, 3000)}
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <div className="flex items-center justify-center gap-2">
                          {brand.avgDiscount}%
                          {getTrendIcon(brand.avgDiscount, 35)}
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <div className="flex items-center justify-center gap-1">
                          <span className="text-yellow-500">★</span>
                          {brand.avgRating}
                          {getTrendIcon(brand.avgRating, 4.0)}
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        {(brand.totalReviews / 1000).toFixed(1)}K
                      </td>
                      <td className="text-center py-4 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <div className="relative w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                              style={{ width: `${brand.sentimentScore * 100}%` }}
                            />
                          </div>
                          <span className="font-medium text-gray-900">
                            {(brand.sentimentScore * 100).toFixed(0)}%
                          </span>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">
                        <Badge
                          className={
                            brand.positioning === 'premium'
                              ? 'bg-purple-100 text-purple-700'
                              : brand.positioning === 'mid-range'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-green-100 text-green-700'
                          }
                        >
                          {brand.positioning}
                        </Badge>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </Card>
          
          {/* Aspect-Level Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Aspect-Level Sentiment Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={aspectData}>
                  <PolarGrid stroke="#e5e7eb" key="polar-grid" />
                  <PolarAngleAxis dataKey="aspect" tick={{ fontSize: 12 }} key="polar-angle" />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} key="polar-radius" />
                  <Tooltip key="tooltip" />
                  <Legend key="legend" />
                  {selectedBrands.map((brandName, index) => (
                    <Radar
                      key={`radar-${brandName}-${index}`}
                      name={brandName}
                      dataKey={brandName}
                      stroke={brandColors[brandName]}
                      fill={brandColors[brandName]}
                      fillOpacity={0.3}
                    />
                  ))}
                </RadarChart>
              </ResponsiveContainer>
            </Card>
            
            {/* Competitive Advantages */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Competitive Positioning</h3>
              <div className="space-y-4">
                {sortedBrands
                  .filter(brand => selectedBrands.includes(brand.name))
                  .map(brand => {
                    const valueScore = (brand.sentimentScore / (brand.avgPrice / 1000)).toFixed(2);
                    const discountStrategy = brand.avgDiscount > 40 ? 'High Discount' : brand.avgDiscount > 30 ? 'Moderate Discount' : 'Low Discount';
                    
                    return (
                      <div key={brand.name} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: brandColors[brand.name] }}
                            />
                            <span className="font-medium text-gray-900">{brand.name}</span>
                          </div>
                          <Badge className="bg-gray-100 text-gray-700">
                            Value Score: {valueScore}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-gray-600">Strategy: </span>
                            <span className="font-medium text-gray-900">{discountStrategy}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Market: </span>
                            <span className="font-medium text-gray-900">{brand.positioning}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </Card>
          </div>
          
          {/* Top Pros & Cons */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {sortedBrands
              .filter(brand => selectedBrands.includes(brand.name))
              .map(brand => {
                const themes = getTopThemes(brand.name);
                return (
                  <Card key={brand.name} className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: brandColors[brand.name] }}
                      />
                      <h3 className="font-semibold text-gray-900">{brand.name}</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-green-700 mb-2 flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" /> Top Positives
                        </h4>
                        <ul className="space-y-1">
                          {themes.positive.length > 0 ? (
                            themes.positive.map(([theme, count]) => (
                              <li key={theme} className="text-sm text-gray-700 flex items-start gap-2">
                                <span className="text-green-600">•</span>
                                <span>{theme} <span className="text-gray-500">({count})</span></span>
                              </li>
                            ))
                          ) : (
                            <li className="text-sm text-gray-500 italic">Strong overall quality</li>
                          )}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-red-700 mb-2 flex items-center gap-1">
                          <TrendingDown className="w-4 h-4" /> Top Complaints
                        </h4>
                        <ul className="space-y-1">
                          {themes.negative.length > 0 ? (
                            themes.negative.map(([theme, count]) => (
                              <li key={theme} className="text-sm text-gray-700 flex items-start gap-2">
                                <span className="text-red-600">•</span>
                                <span>{theme} <span className="text-gray-500">({count})</span></span>
                              </li>
                            ))
                          ) : (
                            <li className="text-sm text-gray-500 italic">Minimal complaints</li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </Card>
                );
              })}
          </div>
        </>
      )}
    </div>
  );
}