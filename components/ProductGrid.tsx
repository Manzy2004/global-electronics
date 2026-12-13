import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onView: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  featureFirst?: boolean;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onView,
  onAddToCart,
  featureFirst = false
}) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
      {products.map((product, index) => {
        const featured = featureFirst && index === 0 && products.length > 1;
        return (
          <ProductCard
            key={product.id}
            product={product}
            onView={() => onView(product)}
            onAddToCart={onAddToCart ? () => onAddToCart(product) : undefined}
            layout={featured ? 'horizontal' : 'vertical'}
            size={featured ? 'large' : 'default'}
            className={featured ? 'md:col-span-2' : ''}
            badge={featured ? 'Featured system' : undefined}
          />
        );
      })}
    </div>
  );
};

export default ProductGrid;
