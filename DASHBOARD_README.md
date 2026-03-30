# Luggage Intelligence Dashboard - Amazon India Competitive Analysis

## Overview

A comprehensive competitive intelligence dashboard analyzing luggage brands on Amazon India. This dashboard synthesizes product data, customer reviews, pricing insights, and sentiment analysis to provide decision-ready insights for luggage brands and marketplace strategists.

## Features

### 1. Dashboard Overview
- **Key Metrics**: Track 6 brands, 60 products, and 47K+ reviews
- **Visual Analytics**: Price comparison, sentiment vs rating analysis, value-for-money scatter plots
- **Market Positioning**: Real-time brand performance rankings with sentiment scores
- **Quick Insights**: Automated identification of top performers, best value, and high-volume brands

### 2. Brand Comparison
- **Side-by-Side Analysis**: Compare multiple brands across 7 key metrics
- **Aspect-Level Sentiment**: Radar chart visualization of 6 product aspects (wheels, handle, material, zipper, size, durability)
- **Competitive Positioning**: Value scores and discount strategies
- **Top Pros & Cons**: Aggregated positive and negative themes per brand with mention counts
- **Sortable Tables**: Click column headers to sort by any metric

### 3. Product Drilldown
- **Advanced Filtering**: Search, brand, category, price range, and minimum rating filters
- **Product List View**: 60 products with sentiment indicators and key specs
- **Detailed Analysis**: Click any product to view:
  - Pricing breakdown with list price and discount percentage
  - Overall sentiment score with visual indicator
  - Aspect-level sentiment bar chart
  - Top appreciation themes with example quotes
  - Top complaint themes with example quotes
  - Value analysis metrics (price per sentiment point, discount strategy, review engagement)

### 4. Agent Insights (AI-Powered Analysis)
- **10 Non-Obvious Insights**: Data-driven conclusions not immediately visible in charts
- **Categorized by Type**: Opportunities, Warnings, Trends, and Recommendations
- **Impact Assessment**: High, medium, and low impact classifications
- **Data-Backed**: Each insight includes 4+ supporting data points
- **Executive Summary**: Strategic overview of market winners, best value, rising stars, and at-risk brands

## Data Coverage

### Brands Analyzed (6)
1. **American Tourister** (Premium) - ₹4,180 avg, 75% sentiment
2. **Nasher Miles** (Premium) - ₹3,680 avg, 72% sentiment
3. **Safari** (Mid-range) - ₹3,250 avg, 68% sentiment
4. **Skybags** (Mid-range) - ₹2,890 avg, 62% sentiment
5. **VIP** (Budget) - ₹2,350 avg, 54% sentiment
6. **Aristocrat** (Budget) - ₹2,180 avg, 48% sentiment

### Products Per Brand
- 10+ products per brand
- Total: 60 products analyzed
- Categories: Cabin, Check-in (Medium, Large), Sets
- Price range: ₹1,699 - ₹12,999

### Review Analysis
- Total reviews: 47,440
- Sentiment analysis on 6 aspects per product
- Positive and negative theme extraction
- Review volume ranges: 389 - 2,134 per product

## Key Insights

### Market Leaders
- **American Tourister** dominates with highest sentiment (75%) despite lowest discounts (28%)
- **Safari** offers best value-for-money with 20.9 sentiment-to-price ratio
- **Nasher Miles** emerges as premium challenger with design differentiation

### Critical Issues
- **Zipper Quality**: Major weakness across budget brands (48-58% negative sentiment)
- **Discount Dependency**: Skybags (42%) and Aristocrat (45%) rely heavily on discounting
- **Rating-Sentiment Gap**: Budget brands mask quality issues with lowered customer expectations

### Opportunities
- **Cabin Luggage Focus**: Drives 60%+ of review volume with higher sentiment
- **Price Floor Discovery**: Sub-₹2,000 products show catastrophic sentiment collapse
- **Wheel Quality Investment**: Highest correlation with repeat purchase intent

## Technical Implementation

### Stack
- **React** with TypeScript
- **React Router** for navigation
- **Recharts** for data visualization
- **Tailwind CSS** for styling
- **Radix UI** components for interactive elements
- **Lucide React** for icons

### Architecture
- **Component-Based**: Modular design with reusable UI components
- **Client-Side Sentiment Analysis**: Aspect-level scoring across 6 dimensions
- **Mock Data Layer**: Realistic Amazon product and review data
- **Responsive Design**: Mobile and desktop optimized

### Data Processing
- Sentiment scores normalized to 0-100 scale
- Aspect-level analysis: wheels, handle, material, zipper, size, durability
- Theme extraction from review text
- Value metrics: sentiment/price ratio, discount strategy classification

## Usage

### Navigation
- **Overview**: Start here for high-level market snapshot
- **Brand Comparison**: Deep-dive into 2-6 brands side-by-side
- **Product Drilldown**: Filter and explore individual products
- **Agent Insights**: Read AI-generated strategic insights

### Filters (Product Drilldown)
- **Search**: Find products by name
- **Brand**: Filter by specific brand or all
- **Category**: Cabin, Check-in, or Sets
- **Price Range**: ₹0 - ₹15,000 slider
- **Minimum Rating**: 0 to 4.5+ stars

### Interactions
- Click brand badges to select/deselect in comparison
- Click table headers to sort by different metrics
- Click product cards to view detailed analysis
- Hover over charts for detailed tooltips

## Strategic Recommendations

### For Premium Brands (American Tourister, Nasher Miles)
- Maintain quality standards to justify premium pricing
- Minimize discounting to preserve brand equity
- Invest in wheel systems and durability

### For Mid-Range Brands (Safari, Skybags)
- Safari: Reduce discount dependency, fix handle durability
- Skybags: Address zipper quality issues urgently
- Both: Emphasize value-for-money positioning

### For Budget Brands (VIP, Aristocrat)
- Avoid sub-₹2,000 pricing tier
- Critical investment needed in zippers and wheels
- Address durability complaints to ensure sustainability

### For All Brands
- Optimize cabin luggage SKUs (highest engagement)
- Communicate sizing accuracy clearly
- Monitor aspect-level sentiment, not just star ratings
- Consider wheel quality as make-or-break factor

## Data Methodology

### Sentiment Scoring
- Overall sentiment: -1 (negative) to +1 (positive), displayed as 0-100%
- Aspect-level: Individual scoring for 6 product dimensions
- Theme extraction: Aggregated mention counts with example quotes

### Price Analysis
- Average selling price by brand and product
- List price vs discounted price calculation
- Discount percentage trends by positioning tier

### Competitive Metrics
- Sentiment-to-price ratio (value score)
- Review volume as market engagement indicator
- Discount strategy classification (Conservative <30%, Moderate 30-40%, Aggressive >40%)

## Limitations & Future Enhancements

### Current Limitations
- Mock data based on realistic Amazon patterns (not real-time scraping)
- Review sentiment uses simulated theme extraction
- Limited to 6 brands (expandable to more)

### Potential Enhancements
- **Real-Time Scraping**: Live Amazon India data integration
- **Historical Trends**: Track brand performance over time
- **Competitor Alerts**: Notify when competitors change pricing/strategy
- **Custom Reports**: Export insights as PDF/CSV
- **Review Trust Analysis**: Detect suspicious review patterns
- **Price Prediction**: ML models for optimal pricing
- **Inventory Insights**: Track stock availability and demand

## Use Cases

### For Brand Managers
- Benchmark against competitors
- Identify product quality issues early
- Optimize pricing and discount strategies
- Understand customer pain points and praise

### For Product Developers
- Prioritize quality improvements (e.g., zipper, wheels)
- Validate new product concepts against market gaps
- Understand aspect-level performance

### For Marketing Teams
- Craft messaging around proven strengths
- Address reputation issues proactively
- Identify differentiation opportunities

### For Business Analysts
- Market sizing and segment analysis
- Competitive positioning strategy
- Value-for-money optimization

## Contact & Support

This dashboard was built as part of the Moonshot AI Agent Internship Assignment. For questions or feedback, please refer to the submission documentation.

---

**Last Updated**: March 29, 2026  
**Data Source**: Amazon India (Mock Data)  
**Version**: 1.0.0
