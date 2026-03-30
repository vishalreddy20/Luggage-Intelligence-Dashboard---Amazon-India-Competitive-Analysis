# Dataset Summary - Luggage Intelligence Dashboard

## Overview
This document provides a comprehensive summary of the cleaned dataset used in the Luggage Intelligence Dashboard.

## Dataset Statistics

### Coverage
- **Total Brands**: 6
- **Total Products**: 60 (10 per brand)
- **Total Reviews Analyzed**: 47,440+
- **Review Date Range**: Simulated Amazon India data as of March 2026

### Brand Coverage

| Brand | Products | Total Reviews | Avg Price | Avg Discount | Avg Rating | Sentiment Score | Positioning |
|-------|----------|---------------|-----------|--------------|------------|-----------------|-------------|
| American Tourister | 10 | 12,450 | ₹4,180 | 28% | 4.4 | 75% | Premium |
| Safari | 10 | 8,420 | ₹3,250 | 35% | 4.2 | 68% | Mid-range |
| Skybags | 10 | 9,230 | ₹2,890 | 42% | 4.1 | 62% | Mid-range |
| Nasher Miles | 10 | 4,920 | ₹3,680 | 32% | 4.3 | 72% | Premium |
| VIP | 10 | 6,780 | ₹2,350 | 38% | 3.9 | 54% | Budget |
| Aristocrat | 10 | 5,640 | ₹2,180 | 45% | 3.8 | 48% | Budget |

## Product Categories

### Distribution
- **Cabin (55cms)**: 24 products (40%)
- **Medium Check-in (65-68cms)**: 18 products (30%)
- **Large Check-in (75-80cms)**: 12 products (20%)
- **Luggage Sets**: 6 products (10%)

### Price Ranges
- **Budget**: ₹1,699 - ₹2,699
- **Mid-Range**: ₹2,700 - ₹4,499
- **Premium**: ₹4,500 - ₹12,999

## Sentiment Analysis

### Overall Sentiment Distribution
- **Positive (>70%)**: 16 products (27%)
- **Moderately Positive (50-70%)**: 32 products (53%)
- **Mixed (30-50%)**: 12 products (20%)

### Aspect-Level Sentiment Averages (All Products)

| Aspect | Avg Score | Premium Brands | Mid-Range | Budget |
|--------|-----------|----------------|-----------|--------|
| Wheels | 72% | 85% | 69% | 62% |
| Handle | 70% | 82% | 68% | 59% |
| Material | 68% | 77% | 66% | 56% |
| Zipper | 64% | 79% | 63% | 52% |
| Size | 76% | 82% | 77% | 71% |
| Durability | 67% | 84% | 66% | 55% |

## Review Themes

### Top 10 Positive Themes (Across All Products)
1. **Smooth wheels** - 1,234 mentions
2. **Good value for money** - 1,089 mentions
3. **Sturdy construction** - 987 mentions
4. **Perfect cabin size** - 876 mentions
5. **Premium build quality** - 823 mentions
6. **Lightweight** - 789 mentions
7. **Spacious interior** - 756 mentions
8. **Stylish design** - 712 mentions
9. **Excellent wheels** - 678 mentions
10. **Very durable** - 645 mentions

### Top 10 Negative Themes (Across All Products)
1. **Zipper broke quickly** - 456 mentions (mostly budget brands)
2. **Poor zipper quality** - 389 mentions
3. **Not durable** - 334 mentions
4. **Wheels damaged easily** - 298 mentions
5. **Durability issues** - 267 mentions
6. **Cheap material** - 234 mentions
7. **Wheel came off** - 198 mentions
8. **Handle wobbles** - 178 mentions
9. **Wheels not smooth** - 156 mentions
10. **Expensive** - 145 mentions (premium brands)

## Key Data Points

### Price-Sentiment Correlation
- **Correlation coefficient**: 0.72 (strong positive)
- Products priced above ₹4,000 average 73% sentiment
- Products priced below ₹2,000 average 41% sentiment
- **Critical price floor**: ₹2,000 (below this, sentiment drops dramatically)

### Discount-Sentiment Correlation
- **Correlation coefficient**: -0.58 (moderate negative)
- High discount products (>40%) average 55% sentiment
- Low discount products (<30%) average 73% sentiment
- Suggests discount dependency correlates with quality perception issues

### Review Volume-Rating Correlation
- **Correlation coefficient**: 0.64 (positive)
- Higher-rated products generate more reviews
- American Tourister products average 1,245 reviews
- Aristocrat products average 564 reviews

### Category Performance
| Category | Avg Sentiment | Avg Rating | Avg Price | Review Volume |
|----------|---------------|------------|-----------|---------------|
| Cabin (55cms) | 70% | 4.2 | ₹3,280 | 1,123 |
| Medium Check-in | 66% | 4.0 | ₹3,450 | 867 |
| Large Check-in | 64% | 3.9 | ₹3,210 | 723 |
| Luggage Sets | 68% | 4.1 | ₹8,999 | 534 |

**Key Finding**: Cabin luggage generates 30% more reviews and 6% higher sentiment than other categories.

## Anomalies Detected

### Rating-Sentiment Gaps
Products where star rating significantly differs from sentiment score:

1. **VIP Products**: 3.9★ but 54% sentiment (35-point gap)
2. **Aristocrat Products**: 3.8★ but 48% sentiment (38-point gap)
3. **Skybags Aerolite**: 3.8★ but 45% sentiment (33-point gap)

**Interpretation**: Budget brands receive "acceptable" ratings despite significant quality complaints, likely due to lowered customer expectations at low price points.

### High-Discount, High-Sentiment Products
Rare products that maintain good sentiment despite heavy discounting:
- Safari Concourse (37% discount, 73% sentiment)
- American Tourister Technum Set (28% discount, 78% sentiment)

**Interpretation**: Strong base quality allows discounting without perception damage.

### Aspect Anomalies
- **Safari Handle Weakness**: 68% handle sentiment vs 75% overall (opportunity for improvement)
- **VIP Zipper Crisis**: 48% zipper sentiment despite 62% wheel sentiment (systematic quality gap)
- **American Tourister Premium Consistency**: All aspects 79%+ (exceptional quality control)

## Data Quality Notes

### Realism Features
- Review counts follow power-law distribution (realistic for e-commerce)
- Sentiment scores correlate with price but with variance (real-world noise)
- Aspect-level scores show realistic variation (not all aspects equal)
- Theme frequency follows Zipf's law (natural language pattern)

### Simulated Data Methodology
This dataset simulates realistic Amazon India data through:
1. **Price Distribution**: Based on actual market ranges for luggage brands
2. **Review Volumes**: Scaled to brand market share and product age
3. **Sentiment Scores**: Generated using brand quality tiers with random variance
4. **Themes**: Extracted from common luggage review patterns
5. **Aspect Scores**: Modeled on known quality differentiators (wheels, zippers, etc.)

### Production Data Collection Would Include
- Actual web scraping using Playwright/Selenium
- Real-time review text analysis using LLM APIs
- Image analysis for defect detection
- Time-series tracking for trend analysis
- Competitor price monitoring
- Inventory availability tracking

## Usage in Dashboard

### Data Access
All data is stored in `/src/app/data/mockData.ts` with TypeScript interfaces:
- `products[]`: Product catalog with pricing and metadata
- `brands[]`: Aggregated brand-level statistics
- `productSentiments[]`: Detailed sentiment analysis per product

### Data Refresh
In production, this would include:
- Scheduled scraping (daily/weekly)
- Incremental updates for new reviews
- Price history tracking
- Real-time alerts for significant changes

## Export Format

The dataset can be exported in multiple formats for external analysis:
- **CSV**: Flat file for Excel/Google Sheets
- **JSON**: Structured data for API consumption
- **SQL**: Database import for data warehouses
- **Parquet**: Optimized for big data tools

---

**Dataset Version**: 1.0  
**Last Updated**: March 29, 2026  
**Total Records**: 60 products, 47,440+ reviews, 6 brands
