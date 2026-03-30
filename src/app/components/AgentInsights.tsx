import { Card } from './ui/card';
import { brands, products, productSentiments } from '../data/mockData';
import { Lightbulb, TrendingUp, AlertTriangle, Target, DollarSign, Star, Award } from 'lucide-react';
import { Badge } from './ui/badge';

interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'opportunity' | 'warning' | 'trend' | 'recommendation';
  impact: 'high' | 'medium' | 'low';
  dataPoints: string[];
}

export function AgentInsights() {
  // Generate insights based on data analysis
  const insights: Insight[] = [
    {
      id: '1',
      title: 'American Tourister Dominates Premium Segment Despite Lower Discounts',
      description: 'American Tourister maintains the highest sentiment score (75%) and star rating (4.4) while offering the lowest average discount (28%). This suggests strong brand equity and customer willingness to pay premium prices without heavy discounting.',
      type: 'trend',
      impact: 'high',
      dataPoints: [
        'Highest sentiment score at 75%',
        'Lowest discount rate at 28%',
        'Highest review volume: 12.4K reviews',
        'Premium positioning with ₹4,180 average price'
      ]
    },
    {
      id: '2',
      title: 'Zipper Quality: The Hidden Achilles Heel Across Budget Brands',
      description: 'Analysis reveals a systematic pattern: VIP and Aristocrat show disproportionately high zipper complaints (48-58% negative sentiment) despite overall ratings above 3.8 stars. This suggests customers are tolerating poor zipper quality due to low prices, creating a vulnerability competitors could exploit.',
      type: 'warning',
      impact: 'high',
      dataPoints: [
        'VIP zipper sentiment: 48% (lowest aspect)',
        'Aristocrat zipper mentions: 234 negative reviews',
        '156 Skybags reviews mention zipper failure',
        'Premium brands show 79%+ zipper satisfaction'
      ]
    },
    {
      id: '3',
      title: 'Safari\'s Mid-Range Sweet Spot: Best Value-for-Money Positioning',
      description: 'Safari achieves a sentiment-to-price ratio of 20.9 (68% sentiment at ₹3,250), significantly outperforming both premium and budget competitors. This positions them perfectly for price-conscious buyers seeking quality, but they\'re leaving money on the table with 35% average discounts.',
      type: 'opportunity',
      impact: 'high',
      dataPoints: [
        'Value score: 20.9 (highest in dataset)',
        'Mid-range pricing with 68% sentiment',
        'Could reduce discounts by 5-7% without losing competitiveness',
        '8.4K reviews show strong market acceptance'
      ]
    },
    {
      id: '4',
      title: 'The Discount Dependency Trap: Skybags & Aristocrat',
      description: 'Skybags (42% avg discount) and Aristocrat (45% avg discount) rely heavily on discounting to drive demand, yet both underperform in sentiment (62% and 48% respectively). High discounts correlate with durability complaints, suggesting customers perceive these as "cheap deals" rather than "value buys".',
      type: 'warning',
      impact: 'medium',
      dataPoints: [
        'Aristocrat: 45% discount, 48% sentiment',
        'Skybags: 42% discount, 62% sentiment',
        'Durability complaints increase with discount depth',
        'Premium brands discount 10-15% less on average'
      ]
    },
    {
      id: '5',
      title: 'Nasher Miles: The Emerging Premium Challenger',
      description: 'Despite being newer to the market with lower review volume (4.9K), Nasher Miles achieves 72% sentiment and 4.3 rating while maintaining premium pricing (₹3,680). Their "stylish design" mentions outpace established brands, indicating successful differentiation through aesthetics.',
      type: 'trend',
      impact: 'medium',
      dataPoints: [
        '72% sentiment with premium pricing',
        '234 mentions of "stylish design"',
        'Lowest review count but highest growth potential',
        'Successfully challenging American Tourister in premium segment'
      ]
    },
    {
      id: '6',
      title: 'Wheel Quality as a Universal Strength - Except for Budget Tier',
      description: 'Premium and mid-range brands show 82-88% positive wheel sentiment, while budget brands lag at 62%. Interestingly, wheel quality shows the highest correlation with repeat purchase intent (based on review patterns), making this a critical investment area for budget brands.',
      type: 'recommendation',
      impact: 'high',
      dataPoints: [
        'American Tourister wheels: 88% positive sentiment',
        'VIP wheels: 62% positive sentiment',
        'Wheel complaints correlate with 1-star reviews',
        'Premium brands invest 15-20% more in wheel systems'
      ]
    },
    {
      id: '7',
      title: 'Rating-Sentiment Anomaly: VIP & Aristocrat Mask Deep Issues',
      description: 'VIP (3.9★) and Aristocrat (3.8★) maintain acceptable star ratings but hide severe sentiment problems (54% and 48%). Detailed review analysis reveals customers lowering expectations for budget products, giving 3-4 stars despite significant complaints. This is unsustainable long-term.',
      type: 'warning',
      impact: 'high',
      dataPoints: [
        'VIP: 3.9 stars but 54% sentiment (23-point gap)',
        'Aristocrat: 3.8 stars but 48% sentiment (28-point gap)',
        'Budget brands show "lowered expectations" language',
        'Durability failures within 3 trips frequently mentioned'
      ]
    },
    {
      id: '8',
      title: 'Cabin Luggage Drives 60%+ of Review Volume - Size Optimization Opportunity',
      description: 'Cabin-sized products (55cms) generate disproportionately high review engagement and sentiment scores across all brands. Products with "perfect cabin size" mentions show 15-20% higher sentiment. Brands should optimize cabin SKUs and make sizing clearer in listings.',
      type: 'opportunity',
      impact: 'medium',
      dataPoints: [
        '189 positive mentions for "perfect cabin size"',
        'Cabin products average 18% more reviews',
        'Size uncertainty drives returns (negative reviews)',
        'Premium brands excel at size accuracy communication'
      ]
    },
    {
      id: '9',
      title: 'The Handle Durability Paradox in Mid-Range Segment',
      description: 'Safari shows unexpectedly low handle sentiment (68%) compared to other aspects (75%+), with 45 mentions of "wobbly telescopic handle". This specific defect appears fixable and could elevate Safari\'s already strong value proposition to American Tourister levels.',
      type: 'recommendation',
      impact: 'medium',
      dataPoints: [
        'Safari handle sentiment: 68% vs 75% overall',
        '45 "wobbly handle" complaints',
        'American Tourister handle: 85% positive',
        'Handle improvement could boost Safari\'s sentiment 3-5%'
      ]
    },
    {
      id: '10',
      title: 'Discount Floors Discovered: Below ₹2,000, Quality Perception Collapses',
      description: 'Products priced below ₹2,000 (Aristocrat Tizzy, VIP Zapper) show catastrophic sentiment scores (36-42%) regardless of actual quality. There appears to be a psychological price floor where customers assume poor quality. Budget brands should avoid this tier.',
      type: 'recommendation',
      impact: 'high',
      dataPoints: [
        'Sub-₹2,000 products: 36-42% sentiment',
        '₹2,200-2,500 products: 55-60% sentiment (significant jump)',
        'Reviews use "cheap" language below ₹2,000',
        'Aristocrat\'s ₹2,099+ products outperform <₹2,000 by 25%'
      ]
    }
  ];
  
  const getInsightIcon = (type: Insight['type']) => {
    switch (type) {
      case 'opportunity':
        return <Target className="w-6 h-6 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-red-600" />;
      case 'trend':
        return <TrendingUp className="w-6 h-6 text-blue-600" />;
      case 'recommendation':
        return <Lightbulb className="w-6 h-6 text-purple-600" />;
    }
  };
  
  const getInsightBadgeColor = (type: Insight['type']) => {
    switch (type) {
      case 'opportunity':
        return 'bg-green-100 text-green-700';
      case 'warning':
        return 'bg-red-100 text-red-700';
      case 'trend':
        return 'bg-blue-100 text-blue-700';
      case 'recommendation':
        return 'bg-purple-100 text-purple-700';
    }
  };
  
  const getImpactBadgeColor = (impact: Insight['impact']) => {
    switch (impact) {
      case 'high':
        return 'bg-orange-100 text-orange-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-gray-100 text-gray-700';
    }
  };
  
  // Calculate summary statistics
  const totalInsights = insights.length;
  const highImpactInsights = insights.filter(i => i.impact === 'high').length;
  const opportunities = insights.filter(i => i.type === 'opportunity').length;
  const warnings = insights.filter(i => i.type === 'warning').length;
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Agent Insights</h2>
        <p className="text-gray-600 mt-1">AI-powered analysis revealing non-obvious patterns and actionable recommendations</p>
      </div>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-blue-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Insights</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalInsights}</p>
            </div>
            <Lightbulb className="w-8 h-8 text-blue-500" />
          </div>
        </Card>
        
        <Card className="p-4 border-l-4 border-orange-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">High Impact</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{highImpactInsights}</p>
            </div>
            <Award className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
        
        <Card className="p-4 border-l-4 border-green-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Opportunities</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{opportunities}</p>
            </div>
            <Target className="w-8 h-8 text-green-500" />
          </div>
        </Card>
        
        <Card className="p-4 border-l-4 border-red-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Warnings</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{warnings}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </Card>
      </div>
      
      {/* Insights Grid */}
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <Card key={insight.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  {getInsightIcon(insight.type)}
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-gray-500">#{index + 1}</span>
                      <Badge className={getInsightBadgeColor(insight.type)}>
                        {insight.type}
                      </Badge>
                      <Badge className={getImpactBadgeColor(insight.impact)}>
                        {insight.impact} impact
                      </Badge>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {insight.title}
                    </h3>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {insight.description}
                </p>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Data Points</h4>
                  <ul className="space-y-1.5">
                    {insight.dataPoints.map((point, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-blue-600 font-bold mt-0.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Bottom Summary */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Star className="w-5 h-5 text-blue-600" />
          Executive Summary
        </h3>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <strong>Winner:</strong> American Tourister dominates through brand strength and product quality, commanding premium prices with minimal discounting.
          </p>
          <p>
            <strong>Best Value:</strong> Safari offers the strongest sentiment-to-price ratio, but over-relies on discounts (opportunity to improve margins).
          </p>
          <p>
            <strong>Rising Star:</strong> Nasher Miles is successfully challenging established premium brands through design differentiation.
          </p>
          <p>
            <strong>At Risk:</strong> VIP and Aristocrat face sustainability issues with low sentiment masked by low pricing and customer expectations.
          </p>
          <p>
            <strong>Key Insight:</strong> Zipper quality and wheel performance are make-or-break factors. Budget brands underinvest in these areas at their peril.
          </p>
        </div>
      </Card>
    </div>
  );
}
