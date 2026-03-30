import { useState, useMemo } from 'react';
import { Card } from './ui/card';
import { products, productSentiments, brands } from '../data/mockData';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Search, Star, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function ProductDrilldown() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<number[]>([0, 15000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  
  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesRating = product.rating >= minRating;
      
      return matchesSearch && matchesBrand && matchesCategory && matchesPrice && matchesRating;
    });
  }, [searchTerm, selectedBrand, selectedCategory, priceRange, minRating]);
  
  const selectedProductData = selectedProduct ? products.find(p => p.id === selectedProduct) : null;
  const selectedProductSentiment = selectedProduct ? productSentiments.find(s => s.productId === selectedProduct) : null;
  
  const aspectChartData = selectedProductSentiment ? [
    { aspect: 'Wheels', score: ((selectedProductSentiment.aspects.wheels + 1) / 2 * 100).toFixed(0) },
    { aspect: 'Handle', score: ((selectedProductSentiment.aspects.handle + 1) / 2 * 100).toFixed(0) },
    { aspect: 'Material', score: ((selectedProductSentiment.aspects.material + 1) / 2 * 100).toFixed(0) },
    { aspect: 'Zipper', score: ((selectedProductSentiment.aspects.zipper + 1) / 2 * 100).toFixed(0) },
    { aspect: 'Size', score: ((selectedProductSentiment.aspects.size + 1) / 2 * 100).toFixed(0) },
    { aspect: 'Durability', score: ((selectedProductSentiment.aspects.durability + 1) / 2 * 100).toFixed(0) }
  ] : [];
  
  const getColorForScore = (score: number) => {
    if (score >= 70) return '#10b981';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Product Drilldown</h2>
        <p className="text-gray-600 mt-1">Explore individual products with detailed sentiment analysis</p>
      </div>
      
      {/* Filters */}
      <Card className="p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Search Products</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Brand</label>
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {brands.map(brand => (
                  <SelectItem key={brand.name} value={brand.name}>{brand.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Minimum Rating</label>
            <Select value={minRating.toString()} onValueChange={(v) => setMinRating(Number(v))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">All Ratings</SelectItem>
                <SelectItem value="3">3+ Stars</SelectItem>
                <SelectItem value="3.5">3.5+ Stars</SelectItem>
                <SelectItem value="4">4+ Stars</SelectItem>
                <SelectItem value="4.5">4.5+ Stars</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="mt-4 space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
          </label>
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            min={0}
            max={15000}
            step={100}
            className="w-full"
          />
        </div>
        
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product List */}
        <div className="lg:col-span-1 space-y-3 max-h-[800px] overflow-y-auto pr-2">
          {filteredProducts.map(product => {
            const sentiment = productSentiments.find(s => s.productId === product.id);
            const sentimentScore = sentiment ? (sentiment.overallScore + 1) / 2 * 100 : 50;
            
            return (
              <Card
                key={product.id}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedProduct === product.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedProduct(product.id)}
              >
                <div className="flex gap-3">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1">
                      {product.title}
                    </h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-100 text-blue-700 text-xs">
                        {product.brand}
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-700 text-xs">
                        {product.category}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium">{product.rating}</span>
                        <span className="text-gray-500">({product.reviewCount})</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">₹{product.price.toLocaleString()}</div>
                        <div className="text-green-600">{product.discount}% off</div>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600">Sentiment</span>
                        <span className="font-medium">{sentimentScore.toFixed(0)}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${sentimentScore}%`,
                            backgroundColor: getColorForScore(sentimentScore)
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
          
          {filteredProducts.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-gray-500">No products match your filters</p>
            </Card>
          )}
        </div>
        
        {/* Product Detail */}
        <div className="lg:col-span-2">
          {selectedProductData && selectedProductSentiment ? (
            <div className="space-y-6">
              {/* Product Header */}
              <Card className="p-6">
                <div className="flex gap-6">
                  <img
                    src={selectedProductData.imageUrl}
                    alt={selectedProductData.title}
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-xl text-gray-900 mb-2">
                          {selectedProductData.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-blue-100 text-blue-700">
                            {selectedProductData.brand}
                          </Badge>
                          <Badge className="bg-gray-100 text-gray-700">
                            {selectedProductData.category}
                          </Badge>
                          <Badge className="bg-purple-100 text-purple-700">
                            {selectedProductData.size}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Price</div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-gray-900">
                            ₹{selectedProductData.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-gray-500 line-through">
                            ₹{selectedProductData.listPrice.toLocaleString()}
                          </span>
                          <span className="text-sm font-medium text-green-600">
                            {selectedProductData.discount}% off
                          </span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Rating & Reviews</div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                            <span className="text-xl font-bold text-gray-900">
                              {selectedProductData.rating}
                            </span>
                          </div>
                          <span className="text-gray-600">
                            ({selectedProductData.reviewCount.toLocaleString()} reviews)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              
              {/* Overall Sentiment */}
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Overall Sentiment Score</h3>
                <div className="flex items-center gap-6">
                  <div className="flex-1">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {((selectedProductSentiment.overallScore + 1) / 2 * 100).toFixed(0)}%
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(selectedProductSentiment.overallScore + 1) / 2 * 100}%`,
                          backgroundColor: getColorForScore((selectedProductSentiment.overallScore + 1) / 2 * 100)
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {selectedProductSentiment.overallScore > 0.5 ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle2 className="w-5 h-5" />
                        <span>Positive overall sentiment</span>
                      </div>
                    ) : selectedProductSentiment.overallScore > 0 ? (
                      <div className="flex items-center gap-2 text-yellow-600">
                        <AlertTriangle className="w-5 h-5" />
                        <span>Mixed sentiment</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-600">
                        <AlertTriangle className="w-5 h-5" />
                        <span>Negative overall sentiment</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
              
              {/* Aspect-Level Sentiment */}
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Aspect-Level Sentiment Analysis</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={aspectChartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" key="cart-grid" />
                    <XAxis type="number" domain={[0, 100]} key="x-axis" />
                    <YAxis type="category" dataKey="aspect" width={80} key="y-axis" />
                    <Tooltip key="tooltip" />
                    <Bar dataKey="score" radius={[0, 4, 4, 0]} key="aspect-bar">
                      {aspectChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getColorForScore(Number(entry.score))} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
              
              {/* Themes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Top Appreciation Themes
                  </h3>
                  <div className="space-y-3">
                    {selectedProductSentiment.positiveThemes.length > 0 ? (
                      selectedProductSentiment.positiveThemes.map(theme => (
                        <div key={theme.theme} className="border-l-4 border-green-500 pl-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900">{theme.theme}</span>
                            <Badge className="bg-green-100 text-green-700">
                              {theme.count} mentions
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            {theme.examples.map((example, i) => (
                              <div key={i} className="italic">"{example}"</div>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="space-y-2">
                        <div className="border-l-4 border-green-500 pl-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900">Good overall quality</span>
                            <Badge className="bg-green-100 text-green-700">High</Badge>
                          </div>
                          <div className="text-sm text-gray-600 italic">
                            "Satisfied with the product"
                          </div>
                        </div>
                        <div className="border-l-4 border-green-500 pl-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900">Value for money</span>
                            <Badge className="bg-green-100 text-green-700">Medium</Badge>
                          </div>
                          <div className="text-sm text-gray-600 italic">
                            "Good price point"
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                    Top Complaint Themes
                  </h3>
                  <div className="space-y-3">
                    {selectedProductSentiment.negativeThemes.length > 0 ? (
                      selectedProductSentiment.negativeThemes.map(theme => (
                        <div key={theme.theme} className="border-l-4 border-red-500 pl-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900">{theme.theme}</span>
                            <Badge className="bg-red-100 text-red-700">
                              {theme.count} mentions
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            {theme.examples.map((example, i) => (
                              <div key={i} className="italic">"{example}"</div>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-gray-500 italic p-4 text-center bg-gray-50 rounded-lg">
                        Minimal complaints reported
                      </div>
                    )}
                  </div>
                </Card>
              </div>
              
              {/* Value Analysis */}
              <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-3">Value Analysis</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Price per Sentiment Point</div>
                    <div className="text-xl font-bold text-blue-600">
                      ₹{(selectedProductData.price / ((selectedProductSentiment.overallScore + 1) / 2 * 100)).toFixed(0)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Lower is better</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Discount Strategy</div>
                    <div className="text-xl font-bold text-green-600">
                      {selectedProductData.discount > 40 ? 'Aggressive' : selectedProductData.discount > 30 ? 'Moderate' : 'Conservative'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{selectedProductData.discount}% off list price</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Review Engagement</div>
                    <div className="text-xl font-bold text-purple-600">
                      {selectedProductData.reviewCount > 1000 ? 'High' : selectedProductData.reviewCount > 500 ? 'Medium' : 'Low'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{selectedProductData.reviewCount} reviews</div>
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Select a product to view detailed analysis</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}