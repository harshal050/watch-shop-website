'use client';

import Image from 'next/image';
import { MessageCircle } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: string;
    description: string;
  };
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const whatsappMessage = `Hi! I'm interested in your ${product.name} watch. Can you tell me more about it?`;
  const whatsappUrl = `https://wa.me/918460000500?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div 
      className="group cursor-pointer border border-border rounded-sm overflow-hidden bg-card hover:shadow-lg transition-all duration-300"
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-muted h-64 md:h-72">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
      </div>

      {/* Content Container */}
      <div className="p-6">
        <h3 className="text-xl font-light text-foreground mb-2">
          {product.name}
        </h3>
        <p className="text-foreground/60 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-lg font-light text-accent">
            {product.price}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(whatsappUrl, '_blank');
            }}
            className="flex items-center gap-2 p-2 rounded-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
            title="Share on WhatsApp"
          >
            <MessageCircle size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
