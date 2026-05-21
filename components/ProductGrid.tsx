'use client';

import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

const PRODUCTS = [
  {
    id: 1,
    name: 'Classic Heritage',
    image: '/1.webp',
    price: '₹8,999',
    description: 'Elegant dress watch with traditional Indian craftsmanship. Stainless steel case with sapphire crystal.',
    details: [
      'Case Material: Stainless Steel',
      'Movement: Automatic',
      'Water Resistance: 50m',
      'Crystal: Sapphire',
      'Band: Leather',
      'Warranty: 2 Years',
    ],
  },
  {
    id: 2,
    name: 'Royal Gold',
    image: '/2.webp',
    price: '₹12,999',
    description: 'Premium gold-tone timepiece with Roman numerals. Perfect for special occasions.',
    details: [
      'Case Material: Gold-tone Stainless Steel',
      'Movement: Quartz',
      'Water Resistance: 30m',
      'Crystal: Mineral',
      'Band: Leather',
      'Warranty: 3 Years',
    ],
  },
  {
    id: 3,
    name: 'Modern Minimalist',
    image: '/3.webp',
    price: '₹6,999',
    description: 'Contemporary design with clean lines. Versatile for everyday wear.',
    details: [
      'Case Material: Stainless Steel',
      'Movement: Quartz',
      'Water Resistance: 50m',
      'Crystal: Mineral',
      'Band: Steel Mesh',
      'Warranty: 2 Years',
    ],
  },
  {
    id: 4,
    name: 'Sports Pro',
    image: '/4.webp',
    price: '₹9,999',
    description: 'Durable sports watch with chronograph. Built for active lifestyle.',
    details: [
      'Case Material: Stainless Steel',
      'Movement: Quartz Chronograph',
      'Water Resistance: 100m',
      'Crystal: Sapphire',
      'Band: Rubber',
      'Warranty: 2 Years',
    ],
  },
  {
    id: 5,
    name: 'Luxury Diamond',
    image: '/5.webp',
    price: '₹15,999',
    description: 'Premium collection with diamond indices. Exquisite craftsmanship.',
    details: [
      'Case Material: White Gold Plated',
      'Movement: Automatic',
      'Water Resistance: 50m',
      'Crystal: Sapphire',
      'Band: Leather',
      'Special Features: Diamond Indices',
      'Warranty: 3 Years',
    ],
  },
  {
    id: 6,
    name: 'Vintage Bronze',
    image: '/6.webp',
    price: '₹7,999',
    description: 'Retro-inspired design with bronze case. Unique character and charm.',
    details: [
      'Case Material: Bronze',
      'Movement: Automatic',
      'Water Resistance: 100m',
      'Crystal: Sapphire',
      'Band: Canvas/Leather',
      'Warranty: 2 Years',
    ],
  },
];

export function ProductGrid({ onProductSelect }: { onProductSelect: (product: any) => void }) {
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);

  return (
    <section id="products" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-foreground mb-4">
            Our Collection
          </h2>
          <p className="text-lg text-foreground/60">
            Explore our carefully curated selection of premium timepieces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
