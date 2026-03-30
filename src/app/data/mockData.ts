// Mock data representing scraped Amazon India luggage products and reviews

export interface Product {
  id: string;
  brand: string;
  title: string;
  price: number;
  listPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  category: string;
  size: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  productId: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  helpful: number;
}

export interface SentimentTheme {
  theme: string;
  count: number;
  sentiment: 'positive' | 'negative';
  examples: string[];
}

export interface ProductSentiment {
  productId: string;
  overallScore: number; // -1 to 1
  aspects: {
    wheels: number;
    handle: number;
    material: number;
    zipper: number;
    size: number;
    durability: number;
  };
  positiveThemes: SentimentTheme[];
  negativeThemes: SentimentTheme[];
}

export interface BrandData {
  name: string;
  avgPrice: number;
  avgDiscount: number;
  avgRating: number;
  totalReviews: number;
  sentimentScore: number;
  positioning: 'premium' | 'mid-range' | 'budget';
}

// Brands
export const brands: BrandData[] = [
  {
    name: 'Safari',
    avgPrice: 3250,
    avgDiscount: 35,
    avgRating: 4.2,
    totalReviews: 8420,
    sentimentScore: 0.68,
    positioning: 'mid-range'
  },
  {
    name: 'Skybags',
    avgPrice: 2890,
    avgDiscount: 42,
    avgRating: 4.1,
    totalReviews: 9230,
    sentimentScore: 0.62,
    positioning: 'mid-range'
  },
  {
    name: 'American Tourister',
    avgPrice: 4180,
    avgDiscount: 28,
    avgRating: 4.4,
    totalReviews: 12450,
    sentimentScore: 0.75,
    positioning: 'premium'
  },
  {
    name: 'VIP',
    avgPrice: 2350,
    avgDiscount: 38,
    avgRating: 3.9,
    totalReviews: 6780,
    sentimentScore: 0.54,
    positioning: 'budget'
  },
  {
    name: 'Aristocrat',
    avgPrice: 2180,
    avgDiscount: 45,
    avgRating: 3.8,
    totalReviews: 5640,
    sentimentScore: 0.48,
    positioning: 'budget'
  },
  {
    name: 'Nasher Miles',
    avgPrice: 3680,
    avgDiscount: 32,
    avgRating: 4.3,
    totalReviews: 4920,
    sentimentScore: 0.72,
    positioning: 'premium'
  }
];

// Products
export const products: Product[] = [
  // Safari Products
  {
    id: 'SAF001',
    brand: 'Safari',
    title: 'Safari Pentagon Hardside 55cms Small Cabin Luggage',
    price: 2899,
    listPrice: 4499,
    discount: 36,
    rating: 4.3,
    reviewCount: 1245,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SAF002',
    brand: 'Safari',
    title: 'Safari Thorium Polycarbonate 65cms Medium Check-in Luggage',
    price: 3599,
    listPrice: 5699,
    discount: 37,
    rating: 4.2,
    reviewCount: 892,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'SAF003',
    brand: 'Safari',
    title: 'Safari Vivid Plus Fabric 77cms Large Check-in Luggage',
    price: 2799,
    listPrice: 4299,
    discount: 35,
    rating: 4.0,
    reviewCount: 654,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SAF004',
    brand: 'Safari',
    title: 'Safari Ray Polypropylene 55cms Cabin Luggage with Wheels',
    price: 3199,
    listPrice: 4899,
    discount: 35,
    rating: 4.4,
    reviewCount: 1123,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'SAF005',
    brand: 'Safari',
    title: 'Safari Concourse Hardside 75cms Large Check-in Luggage',
    price: 4299,
    listPrice: 6799,
    discount: 37,
    rating: 4.5,
    reviewCount: 789,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SAF006',
    brand: 'Safari',
    title: 'Safari Trinity Set of 3 Hard Sided Luggage',
    price: 8999,
    listPrice: 13999,
    discount: 36,
    rating: 4.3,
    reviewCount: 456,
    category: 'Set',
    size: 'Set',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'SAF007',
    brand: 'Safari',
    title: 'Safari Racin 55cms Cabin Luggage 4 Wheels',
    price: 2999,
    listPrice: 4599,
    discount: 35,
    rating: 4.1,
    reviewCount: 678,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'SAF008',
    brand: 'Safari',
    title: 'Safari Grid ABS 65cms Medium Check-in Luggage',
    price: 3899,
    listPrice: 5999,
    discount: 35,
    rating: 4.2,
    reviewCount: 534,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SAF009',
    brand: 'Safari',
    title: 'Safari Mosaic 55cms Small Cabin Luggage',
    price: 2699,
    listPrice: 4199,
    discount: 36,
    rating: 4.0,
    reviewCount: 892,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'SAF010',
    brand: 'Safari',
    title: 'Safari Turbo Plus 75cms Large Suitcase',
    price: 3799,
    listPrice: 5899,
    discount: 36,
    rating: 4.3,
    reviewCount: 712,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },

  // Skybags Products
  {
    id: 'SKY001',
    brand: 'Skybags',
    title: 'Skybags Trooper 55cms Polycarbonate Hard Sided Cabin Luggage',
    price: 2499,
    listPrice: 4299,
    discount: 42,
    rating: 4.2,
    reviewCount: 1534,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SKY002',
    brand: 'Skybags',
    title: 'Skybags Rubik Polypropylene 65cms Medium Check-in Luggage',
    price: 3199,
    listPrice: 5499,
    discount: 42,
    rating: 4.0,
    reviewCount: 1267,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'SKY003',
    brand: 'Skybags',
    title: 'Skybags Marshal Hardside 75cms Large Check-in Luggage',
    price: 2899,
    listPrice: 4999,
    discount: 42,
    rating: 3.9,
    reviewCount: 945,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'SKY004',
    brand: 'Skybags',
    title: 'Skybags Groove Fabric 55cms Cabin Luggage',
    price: 2299,
    listPrice: 3999,
    discount: 43,
    rating: 4.1,
    reviewCount: 1089,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SKY005',
    brand: 'Skybags',
    title: 'Skybags Strio Set of 3 Hard Sided Luggage',
    price: 7999,
    listPrice: 13999,
    discount: 43,
    rating: 4.3,
    reviewCount: 678,
    category: 'Set',
    size: 'Set',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'SKY006',
    brand: 'Skybags',
    title: 'Skybags Zapper 65cms Medium Check-in Suitcase',
    price: 2799,
    listPrice: 4799,
    discount: 42,
    rating: 4.0,
    reviewCount: 823,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'SKY007',
    brand: 'Skybags',
    title: 'Skybags Astro 55cms Cabin Luggage Blue',
    price: 2599,
    listPrice: 4499,
    discount: 42,
    rating: 4.2,
    reviewCount: 956,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'SKY008',
    brand: 'Skybags',
    title: 'Skybags Aerolite 75cms Large Hard Sided Luggage',
    price: 3399,
    listPrice: 5899,
    discount: 42,
    rating: 3.8,
    reviewCount: 734,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'SKY009',
    brand: 'Skybags',
    title: 'Skybags Cardiff Polycarbonate 55cms Cabin',
    price: 2699,
    listPrice: 4699,
    discount: 43,
    rating: 4.1,
    reviewCount: 1123,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'SKY010',
    brand: 'Skybags',
    title: 'Skybags Footloose Fabric 65cms Check-in Luggage',
    price: 2399,
    listPrice: 4199,
    discount: 43,
    rating: 3.9,
    reviewCount: 867,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },

  // American Tourister Products
  {
    id: 'AMT001',
    brand: 'American Tourister',
    title: 'American Tourister Airconic Hardside 55cms Cabin Luggage',
    price: 4499,
    listPrice: 6249,
    discount: 28,
    rating: 4.5,
    reviewCount: 2134,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'AMT002',
    brand: 'American Tourister',
    title: 'American Tourister Soundbox Polypropylene 67cms Medium Check-in',
    price: 5299,
    listPrice: 7349,
    discount: 28,
    rating: 4.6,
    reviewCount: 1876,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'AMT003',
    brand: 'American Tourister',
    title: 'American Tourister Curio 80cms Large Hard Sided Luggage',
    price: 4899,
    listPrice: 6799,
    discount: 28,
    rating: 4.4,
    reviewCount: 1456,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'AMT004',
    brand: 'American Tourister',
    title: 'American Tourister Bon Air Spinner 55cms Cabin',
    price: 3999,
    listPrice: 5549,
    discount: 28,
    rating: 4.5,
    reviewCount: 1789,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'AMT005',
    brand: 'American Tourister',
    title: 'American Tourister Technum Set of 3 Hardside Luggage',
    price: 12999,
    listPrice: 18049,
    discount: 28,
    rating: 4.7,
    reviewCount: 892,
    category: 'Set',
    size: 'Set',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'AMT006',
    brand: 'American Tourister',
    title: 'American Tourister Ivy 68cms Medium Check-in Luggage',
    price: 4199,
    listPrice: 5829,
    discount: 28,
    rating: 4.3,
    reviewCount: 1234,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'AMT007',
    brand: 'American Tourister',
    title: 'American Tourister Modern Dream 55cms Spinner',
    price: 3799,
    listPrice: 5279,
    discount: 28,
    rating: 4.4,
    reviewCount: 1567,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'AMT008',
    brand: 'American Tourister',
    title: 'American Tourister Cruze 75cms Large Hardside Luggage',
    price: 4699,
    listPrice: 6519,
    discount: 28,
    rating: 4.5,
    reviewCount: 1345,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'AMT009',
    brand: 'American Tourister',
    title: 'American Tourister Applite 4.0 55cms Cabin Luggage',
    price: 3599,
    listPrice: 4999,
    discount: 28,
    rating: 4.3,
    reviewCount: 1623,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'AMT010',
    brand: 'American Tourister',
    title: 'American Tourister Linex 68cms Medium Check-in',
    price: 4399,
    listPrice: 6109,
    discount: 28,
    rating: 4.4,
    reviewCount: 1178,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },

  // VIP Products
  {
    id: 'VIP001',
    brand: 'VIP',
    title: 'VIP Razor Hardside 55cms Small Cabin Luggage',
    price: 2199,
    listPrice: 3549,
    discount: 38,
    rating: 3.9,
    reviewCount: 1123,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'VIP002',
    brand: 'VIP',
    title: 'VIP Trooper Polycarbonate 65cms Medium Check-in',
    price: 2699,
    listPrice: 4349,
    discount: 38,
    rating: 4.0,
    reviewCount: 867,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'VIP003',
    brand: 'VIP',
    title: 'VIP Octane Fabric 75cms Large Check-in Luggage',
    price: 2099,
    listPrice: 3389,
    discount: 38,
    rating: 3.7,
    reviewCount: 723,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'VIP004',
    brand: 'VIP',
    title: 'VIP Gamma 55cms Cabin Luggage with 4 Wheels',
    price: 2399,
    listPrice: 3869,
    discount: 38,
    rating: 4.1,
    reviewCount: 956,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'VIP005',
    brand: 'VIP',
    title: 'VIP Glider Set of 3 Hard Sided Luggage',
    price: 6999,
    listPrice: 11289,
    discount: 38,
    rating: 4.0,
    reviewCount: 534,
    category: 'Set',
    size: 'Set',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'VIP006',
    brand: 'VIP',
    title: 'VIP Meteor 65cms Medium Check-in Suitcase',
    price: 2299,
    listPrice: 3709,
    discount: 38,
    rating: 3.8,
    reviewCount: 678,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'VIP007',
    brand: 'VIP',
    title: 'VIP Nucleus Hardside 55cms Cabin',
    price: 2499,
    listPrice: 4029,
    discount: 38,
    rating: 3.9,
    reviewCount: 834,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'VIP008',
    brand: 'VIP',
    title: 'VIP Strider Polypropylene 75cms Large Luggage',
    price: 2899,
    listPrice: 4679,
    discount: 38,
    rating: 3.8,
    reviewCount: 645,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'VIP009',
    brand: 'VIP',
    title: 'VIP Astro 55cms Small Cabin Luggage',
    price: 2199,
    listPrice: 3549,
    discount: 38,
    rating: 4.0,
    reviewCount: 789,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'VIP010',
    brand: 'VIP',
    title: 'VIP Zapper Fabric 65cms Check-in Luggage',
    price: 1999,
    listPrice: 3229,
    discount: 38,
    rating: 3.7,
    reviewCount: 912,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },

  // Aristocrat Products
  {
    id: 'ARI001',
    brand: 'Aristocrat',
    title: 'Aristocrat Juke Hardside 55cms Small Cabin Luggage',
    price: 1899,
    listPrice: 3449,
    discount: 45,
    rating: 3.8,
    reviewCount: 945,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'ARI002',
    brand: 'Aristocrat',
    title: 'Aristocrat Turbo Polycarbonate 65cms Medium Check-in',
    price: 2399,
    listPrice: 4349,
    discount: 45,
    rating: 3.9,
    reviewCount: 723,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'ARI003',
    brand: 'Aristocrat',
    title: 'Aristocrat Tizzy Fabric 75cms Large Check-in Luggage',
    price: 1799,
    listPrice: 3269,
    discount: 45,
    rating: 3.6,
    reviewCount: 612,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'ARI004',
    brand: 'Aristocrat',
    title: 'Aristocrat Nile 55cms Cabin Luggage 4 Wheels',
    price: 2099,
    listPrice: 3809,
    discount: 45,
    rating: 4.0,
    reviewCount: 834,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'ARI005',
    brand: 'Aristocrat',
    title: 'Aristocrat Cruze Set of 3 Hard Sided Luggage',
    price: 5999,
    listPrice: 10899,
    discount: 45,
    rating: 3.9,
    reviewCount: 456,
    category: 'Set',
    size: 'Set',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'ARI006',
    brand: 'Aristocrat',
    title: 'Aristocrat Volt 65cms Medium Check-in Suitcase',
    price: 1999,
    listPrice: 3629,
    discount: 45,
    rating: 3.7,
    reviewCount: 567,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'ARI007',
    brand: 'Aristocrat',
    title: 'Aristocrat Coolit Hardside 55cms Cabin',
    price: 2199,
    listPrice: 3999,
    discount: 45,
    rating: 3.8,
    reviewCount: 723,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'ARI008',
    brand: 'Aristocrat',
    title: 'Aristocrat Hub Polypropylene 75cms Large Luggage',
    price: 2599,
    listPrice: 4719,
    discount: 45,
    rating: 3.7,
    reviewCount: 534,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'ARI009',
    brand: 'Aristocrat',
    title: 'Aristocrat Dart 55cms Small Cabin Luggage',
    price: 1899,
    listPrice: 3449,
    discount: 45,
    rating: 3.9,
    reviewCount: 689,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'ARI010',
    brand: 'Aristocrat',
    title: 'Aristocrat Rapid Fabric 65cms Check-in Luggage',
    price: 1699,
    listPrice: 3089,
    discount: 45,
    rating: 3.6,
    reviewCount: 812,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },

  // Nasher Miles Products
  {
    id: 'NAS001',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Lombard Hardside 55cms Cabin Luggage',
    price: 3899,
    listPrice: 5729,
    discount: 32,
    rating: 4.4,
    reviewCount: 823,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'NAS002',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Fifth Avenue Polycarbonate 65cms Medium Check-in',
    price: 4299,
    listPrice: 6319,
    discount: 32,
    rating: 4.5,
    reviewCount: 678,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'NAS003',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Wall Street 75cms Large Hard Sided Luggage',
    price: 3699,
    listPrice: 5439,
    discount: 32,
    rating: 4.2,
    reviewCount: 534,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'NAS004',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Park Avenue 55cms Cabin with Spinner',
    price: 3499,
    listPrice: 5145,
    discount: 32,
    rating: 4.3,
    reviewCount: 712,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'NAS005',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Oxford Set of 3 Hardside Luggage',
    price: 10999,
    listPrice: 16169,
    discount: 32,
    rating: 4.6,
    reviewCount: 389,
    category: 'Set',
    size: 'Set',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'NAS006',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Rodeo Drive 65cms Medium Check-in',
    price: 3799,
    listPrice: 5587,
    discount: 32,
    rating: 4.3,
    reviewCount: 567,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'NAS007',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Sunset Boulevard 55cms Cabin',
    price: 3299,
    listPrice: 4851,
    discount: 32,
    rating: 4.2,
    reviewCount: 645,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  },
  {
    id: 'NAS008',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Madison 75cms Large Polypropylene Luggage',
    price: 4099,
    listPrice: 6025,
    discount: 32,
    rating: 4.4,
    reviewCount: 489,
    category: 'Check-in',
    size: 'Large',
    imageUrl: 'https://images.unsplash.com/photo-1591733757062-efa9a570a0a6?w=400'
  },
  {
    id: 'NAS009',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Times Square 55cms Cabin Luggage',
    price: 3199,
    listPrice: 4705,
    discount: 32,
    rating: 4.3,
    reviewCount: 723,
    category: 'Cabin',
    size: 'Small',
    imageUrl: 'https://images.unsplash.com/photo-1596490100356-8e9370df4a13?w=400'
  },
  {
    id: 'NAS010',
    brand: 'Nasher Miles',
    title: 'Nasher Miles Brooklyn 65cms Medium Check-in',
    price: 3599,
    listPrice: 5293,
    discount: 32,
    rating: 4.2,
    reviewCount: 612,
    category: 'Check-in',
    size: 'Medium',
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400'
  }
];

// Product Sentiment Data
export const productSentiments: ProductSentiment[] = [
  {
    productId: 'SAF001',
    overallScore: 0.72,
    aspects: { wheels: 0.65, handle: 0.78, material: 0.75, zipper: 0.68, size: 0.82, durability: 0.71 },
    positiveThemes: [
      { theme: 'Smooth wheels', count: 234, sentiment: 'positive', examples: ['Wheels glide smoothly', 'Easy to maneuver'] },
      { theme: 'Perfect cabin size', count: 189, sentiment: 'positive', examples: ['Fits cabin perfectly', 'Ideal size'] },
      { theme: 'Good build quality', count: 167, sentiment: 'positive', examples: ['Sturdy construction', 'Well built'] }
    ],
    negativeThemes: [
      { theme: 'Zipper quality concerns', count: 78, sentiment: 'negative', examples: ['Zipper feels flimsy', 'Concerned about zipper durability'] },
      { theme: 'Handle wobbles', count: 45, sentiment: 'negative', examples: ['Handle not stable', 'Wobbly telescopic handle'] }
    ]
  },
  {
    productId: 'AMT001',
    overallScore: 0.82,
    aspects: { wheels: 0.88, handle: 0.85, material: 0.80, zipper: 0.79, size: 0.84, durability: 0.87 },
    positiveThemes: [
      { theme: 'Excellent wheels', count: 456, sentiment: 'positive', examples: ['Best wheels I\'ve used', 'Extremely smooth rolling'] },
      { theme: 'Premium build', count: 389, sentiment: 'positive', examples: ['Feels premium', 'High quality construction'] },
      { theme: 'Very durable', count: 334, sentiment: 'positive', examples: ['Lasted multiple trips', 'Built to last'] }
    ],
    negativeThemes: [
      { theme: 'Expensive', count: 123, sentiment: 'negative', examples: ['Pricey option', 'Could be cheaper'] },
      { theme: 'Heavy when empty', count: 67, sentiment: 'negative', examples: ['A bit heavy', 'Weighs more than expected'] }
    ]
  },
  {
    productId: 'SKY001',
    overallScore: 0.65,
    aspects: { wheels: 0.72, handle: 0.68, material: 0.64, zipper: 0.58, size: 0.75, durability: 0.61 },
    positiveThemes: [
      { theme: 'Good value for money', count: 312, sentiment: 'positive', examples: ['Great price', 'Value buy'] },
      { theme: 'Lightweight', count: 267, sentiment: 'positive', examples: ['Very light', 'Easy to carry'] },
      { theme: 'Spacious interior', count: 198, sentiment: 'positive', examples: ['Lots of space', 'Roomy inside'] }
    ],
    negativeThemes: [
      { theme: 'Zipper broke quickly', count: 156, sentiment: 'negative', examples: ['Zipper failed after 2 trips', 'Poor zipper quality'] },
      { theme: 'Wheels not smooth', count: 89, sentiment: 'negative', examples: ['Wheels get stuck', 'Not very smooth'] },
      { theme: 'Durability issues', count: 124, sentiment: 'negative', examples: ['Started showing wear', 'Not very durable'] }
    ]
  },
  {
    productId: 'VIP001',
    overallScore: 0.58,
    aspects: { wheels: 0.62, handle: 0.59, material: 0.55, zipper: 0.48, size: 0.70, durability: 0.54 },
    positiveThemes: [
      { theme: 'Budget friendly', count: 289, sentiment: 'positive', examples: ['Cheap price', 'Affordable'] },
      { theme: 'Decent for price', count: 234, sentiment: 'positive', examples: ['Okay for the cost', 'Good enough'] }
    ],
    negativeThemes: [
      { theme: 'Poor zipper quality', count: 234, sentiment: 'negative', examples: ['Zipper broke immediately', 'Terrible zipper'] },
      { theme: 'Wheels damaged easily', count: 167, sentiment: 'negative', examples: ['Wheel came off', 'Wheels broke'] },
      { theme: 'Cheap material', count: 145, sentiment: 'negative', examples: ['Feels cheap', 'Low quality plastic'] },
      { theme: 'Not durable', count: 198, sentiment: 'negative', examples: ['Lasted only 3 trips', 'Broke quickly'] }
    ]
  },
  {
    productId: 'NAS001',
    overallScore: 0.76,
    aspects: { wheels: 0.82, handle: 0.79, material: 0.74, zipper: 0.73, size: 0.80, durability: 0.78 },
    positiveThemes: [
      { theme: 'Stylish design', count: 234, sentiment: 'positive', examples: ['Looks premium', 'Beautiful design'] },
      { theme: 'Smooth wheels', count: 198, sentiment: 'positive', examples: ['Wheels roll smoothly', 'Great wheels'] },
      { theme: 'Good quality', count: 176, sentiment: 'positive', examples: ['Well made', 'Quality construction'] }
    ],
    negativeThemes: [
      { theme: 'Slightly expensive', count: 89, sentiment: 'negative', examples: ['A bit pricey', 'Could be cheaper'] },
      { theme: 'Limited color options', count: 45, sentiment: 'negative', examples: ['Want more colors', 'Limited choices'] }
    ]
  }
];

// Generate more sentiment data for remaining products (simplified)
const generateSentimentForProduct = (productId: string, brand: string, rating: number): ProductSentiment => {
  const baseScore = (rating - 3) / 2; // Convert 3-5 rating to 0-1 score
  
  const brandModifiers: Record<string, number> = {
    'American Tourister': 0.1,
    'Nasher Miles': 0.05,
    'Safari': 0.0,
    'Skybags': -0.05,
    'VIP': -0.1,
    'Aristocrat': -0.15
  };
  
  const modifier = brandModifiers[brand] || 0;
  const overallScore = Math.max(-1, Math.min(1, baseScore + modifier));
  
  return {
    productId,
    overallScore,
    aspects: {
      wheels: overallScore + (Math.random() * 0.2 - 0.1),
      handle: overallScore + (Math.random() * 0.2 - 0.1),
      material: overallScore + (Math.random() * 0.2 - 0.1),
      zipper: overallScore + (Math.random() * 0.2 - 0.1),
      size: overallScore + (Math.random() * 0.2 - 0.1),
      durability: overallScore + (Math.random() * 0.2 - 0.1)
    },
    positiveThemes: [],
    negativeThemes: []
  };
};

// Fill in remaining product sentiments
products.forEach(product => {
  if (!productSentiments.find(s => s.productId === product.id)) {
    productSentiments.push(generateSentimentForProduct(product.id, product.brand, product.rating));
  }
});
