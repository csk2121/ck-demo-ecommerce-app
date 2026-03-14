import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  badge?: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  emoji: string;
  colorClass: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Onyx Cashmere Coat',
      category: 'Outerwear',
      price: 489,
      originalPrice: 620,
      description: 'Double-faced cashmere blend with clean lapels and a structured silhouette. Timeless investment piece.',
      badge: 'Sale',
      rating: 4.8,
      reviews: 142,
      inStock: true,
      emoji: '🧥',
      colorClass: 'card-color-1'
    },
    {
      id: 2,
      name: 'Silk Charmeuse Blouse',
      category: 'Tops',
      price: 195,
      description: 'Pure silk charmeuse with a relaxed drape and hidden placket. Effortlessly elegant.',
      badge: 'New',
      rating: 4.9,
      reviews: 89,
      inStock: true,
      emoji: '👔',
      colorClass: 'card-color-2'
    },
    {
      id: 3,
      name: 'Heritage Canvas Tote',
      category: 'Accessories',
      price: 145,
      description: 'Heavyweight waxed canvas with full-grain leather handles. Built for daily life.',
      rating: 4.7,
      reviews: 215,
      inStock: true,
      emoji: '👜',
      colorClass: 'card-color-3'
    },
    {
      id: 4,
      name: 'Merino Crewneck Knit',
      category: 'Knitwear',
      price: 220,
      originalPrice: 265,
      description: 'Extra-fine Merino wool in a relaxed crew fit. Breathable, lightweight, and refined.',
      badge: 'Sale',
      rating: 4.6,
      reviews: 178,
      inStock: true,
      emoji: '🧶',
      colorClass: 'card-color-4'
    },
    {
      id: 5,
      name: 'Leather Chelsea Boots',
      category: 'Footwear',
      price: 349,
      description: 'Full-grain leather upper with elasticated side panels. Hand-finished in Portugal.',
      badge: 'Bestseller',
      rating: 4.9,
      reviews: 304,
      inStock: true,
      emoji: '👢',
      colorClass: 'card-color-5'
    },
    {
      id: 6,
      name: 'Slim Tailored Trouser',
      category: 'Trousers',
      price: 185,
      description: 'Wool-blend fabric with a contemporary slim cut. Fully lined with a clean break hem.',
      rating: 4.5,
      reviews: 96,
      inStock: true,
      emoji: '👖',
      colorClass: 'card-color-6'
    },
    {
      id: 7,
      name: 'Tortoise Acetate Frames',
      category: 'Accessories',
      price: 280,
      description: 'Handmade Italian acetate in a classic round frame. Comes with a hard case.',
      badge: 'New',
      rating: 4.7,
      reviews: 63,
      inStock: true,
      emoji: '🕶️',
      colorClass: 'card-color-1'
    },
    {
      id: 8,
      name: 'Satin Slip Dress',
      category: 'Dresses',
      price: 265,
      originalPrice: 320,
      description: 'Bias-cut satin in ivory with a delicate lace trim. From day to evening.',
      badge: 'Sale',
      rating: 4.8,
      reviews: 131,
      inStock: false,
      emoji: '👗',
      colorClass: 'card-color-2'
    },
    {
      id: 9,
      name: 'Gold Vermeil Hoops',
      category: 'Jewellery',
      price: 95,
      description: 'Sterling silver base with 18k gold vermeil. Lightweight and hypoallergenic.',
      rating: 5.0,
      reviews: 247,
      inStock: true,
      emoji: '💍',
      colorClass: 'card-color-3'
    }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getFeatured(): Product[] {
    return this.products.filter(p => p.badge === 'Bestseller' || p.rating >= 4.8).slice(0, 4);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }

  getByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }
}
