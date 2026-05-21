'use client';

import Image from 'next/image';
import { X, MessageCircle } from 'lucide-react';
import { useEffect } from 'react';

interface ProductModalProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: string;
    description: string;
    details: string[];
  };
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const whatsappMessage = `Hi! I'm interested in your ${product.name} watch (${product.price}). Can you provide more information?`;
  const whatsappUrl = `https://wa.me/918460000500?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-card rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-sm transition-colors z-10"
        >
          <X size={24} className="text-foreground" />
        </button>

        {/* Image */}
        <div className="relative h-96 bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-4xl font-light text-foreground mb-2">
            {product.name}
          </h2>
          <p className="text-foreground/60 mb-6">
            {product.description}
          </p>

          {/* Price and Action */}
          <div className="flex items-center justify-between mb-8 pb-8 border-b border-border">
            <span className="text-3xl font-light text-accent">
              {product.price}
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors font-medium"
            >
              <MessageCircle size={20} />
              Share on WhatsApp
            </a>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-xl font-light text-foreground mb-4">
              Specifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.details.map((detail, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-foreground/80">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
