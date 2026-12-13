import React from 'react';
import { Product } from '../types';
import { availabilityLabel, formatPrice, isInverterProduct } from '../constants';
import { ArrowRight, ShoppingBag } from './Icons';

interface ProductCardProps {
  product: Product;
  onView: () => void;
  onAddToCart?: () => void;
  layout?: 'vertical' | 'horizontal';
  size?: 'default' | 'large';
  className?: string;
  badge?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onView,
  onAddToCart,
  layout = 'vertical',
  size = 'default',
  className = '',
  badge
}) => {
  const horizontal = layout === 'horizontal';
  const large = size === 'large';
  const inverter = isInverterProduct(product);
  const available = product.stock > 0;

  return (
    <article
      className={`bento bento-interactive group flex h-full flex-col ${
        horizontal ? 'sm:flex-row' : ''
      } ${className}`}
    >
      <div
        className={`product-stage shrink-0 ${
          horizontal
            ? 'h-64 w-full sm:h-auto sm:min-h-[340px] sm:w-[44%]'
            : large
              ? 'h-[20rem] sm:h-[26rem] lg:h-[32rem]'
              : 'h-64 sm:h-[18rem]'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          className="product-image max-h-[82%] max-w-[82%]"
          loading="lazy"
          decoding="async"
        />

        <div className="stage-badge left-4 top-4 flex flex-wrap gap-2">
          <span className="chip chip-brand">{product.brand}</span>
          <span className="chip">{inverter ? 'Inverter' : product.type}</span>
          {badge ? <span className="chip chip-dark bg-[rgba(11,11,13,0.72)] border-transparent text-white">{badge}</span> : null}
        </div>

        <div className="stage-badge bottom-4 right-4">
          <span className="chip bg-white/90 backdrop-blur-sm">{product.btu.toLocaleString('en-US')} BTU</span>
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${large ? 'p-6 sm:p-8' : 'p-5 sm:p-6'}`}>
        <div className="flex items-start justify-between gap-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
            {product.brand} <span className="muted-2">/ {product.type}</span>
          </p>
          <span className="status shrink-0">
            <span className={`status-dot ${available ? '' : 'status-dot-red'}`} />
            {availabilityLabel(product)}
          </span>
        </div>

        <h3
          className={`mt-3 font-display font-bold leading-[1.1] tracking-[-0.035em] text-body ${
            large ? 'text-2xl sm:text-[2rem]' : 'text-xl sm:text-[1.35rem]'
          }`}
        >
          {product.name}
        </h3>

        <p className={`mt-3 ${large ? 'line-clamp-3' : 'line-clamp-2'} text-[13px] leading-7 muted`}>
          {product.description}
        </p>

        {large ? (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {product.features.slice(0, 3).map((feature) => (
              <span key={feature} className="chip">
                {feature}
              </span>
            ))}
          </div>
        ) : null}

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-hairline py-4">
          <div>
            <dt className="text-[9px] font-bold uppercase tracking-[0.18em] muted-2">Capacity</dt>
            <dd className="mt-1 text-[13px] font-semibold text-body">
              {product.btu.toLocaleString('en-US')} BTU
            </dd>
          </div>
          <div>
            <dt className="text-[9px] font-bold uppercase tracking-[0.18em] muted-2">Type</dt>
            <dd className="mt-1 text-[13px] font-semibold text-body">
              {inverter ? 'Inverter split' : product.type}
            </dd>
          </div>
        </dl>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] muted-2">Price</p>
              <p className="mt-1 font-display text-[1.35rem] font-bold tracking-[-0.03em] text-body">
                {product.price > 0 ? formatPrice(product.price, product.currency) : 'Price on request'}
              </p>
            </div>
          </div>

          <div className="mt-5 flex gap-2.5">
            <button
              type="button"
              onClick={onView}
              className="btn btn-dark btn-sm flex-1"
              aria-label={`View details for ${product.name}`}
              data-cursor="view"
              data-cursor-label="View"
            >
              View details
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            {onAddToCart ? (
              <button
                type="button"
                onClick={onAddToCart}
                className="btn btn-outline btn-icon btn-sm shrink-0"
                aria-label={`Add ${product.name} to your quote list`}
                title="Add to quote list"
                data-cursor="button"
                data-cursor-label="Add"
              >
                <ShoppingBag className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
