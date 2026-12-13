import React from 'react';
import { X } from './Icons';

export type CapacityRange = 'all' | 'up-to-12000' | '12001-18000' | '18001-24000' | 'above-24000';
export type PriceRange = 'all' | 'under-3m' | '3m-3.5m' | 'over-3.5m';

export interface ProductFilterState {
  brand: string;
  type: string;
  capacity: CapacityRange;
  price: PriceRange;
  inverter: 'all' | 'inverter' | 'non-inverter';
  availability: 'all' | 'in-stock';
}

export const DEFAULT_PRODUCT_FILTERS: ProductFilterState = {
  brand: 'All',
  type: 'All',
  capacity: 'all',
  price: 'all',
  inverter: 'all',
  availability: 'all'
};

export const countActiveFilters = (filters: ProductFilterState): number => {
  let count = 0;
  if (filters.brand !== 'All') count += 1;
  if (filters.type !== 'All') count += 1;
  if (filters.capacity !== 'all') count += 1;
  if (filters.price !== 'all') count += 1;
  if (filters.inverter !== 'all') count += 1;
  if (filters.availability !== 'all') count += 1;
  return count;
};

interface ProductFiltersProps {
  filters: ProductFilterState;
  onChange: (patch: Partial<ProductFilterState>) => void;
  onReset: () => void;
  brands: string[];
  types: string[];
  activeCount: number;
}

const pillClass = (active: boolean) =>
  `rounded-md border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.11em] transition-colors ${
    active
      ? 'border-brand bg-brand text-white'
      : 'border-[var(--border-strong)] bg-transparent text-[var(--text-2)] hover:border-[var(--text-3)] hover:text-[var(--text)]'
  }`;

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onChange,
  onReset,
  brands,
  types,
  activeCount
}) => {
  return (
    <div className="bento p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
        <div>
          <p className="eyebrow">Refine</p>
          <h2 className="mt-3 font-display text-xl font-bold tracking-[-0.03em] text-body">
            Filters
          </h2>
        </div>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand transition-opacity hover:opacity-75"
          >
            <X className="h-3 w-3" />
            Reset ({activeCount})
          </button>
        ) : null}
      </div>

      <div className="mt-5 space-y-6">
        <fieldset>
          <legend className="field-label">Brand</legend>
          <label className="block">
            <span className="sr-only">Filter by brand</span>
            <select
              className="field"
              value={filters.brand}
              onChange={(event) => onChange({ brand: event.target.value })}
            >
              <option value="All">All brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend className="field-label">Air conditioner type</legend>
          <div className="flex flex-wrap gap-2">
            {['All', ...types].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => onChange({ type })}
                aria-pressed={filters.type === type}
                className={pillClass(filters.type === type)}
              >
                {type === 'All' ? 'All types' : type}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="field-label">Cooling capacity</legend>
          <label className="block">
            <span className="sr-only">Filter by cooling capacity</span>
            <select
              className="field"
              value={filters.capacity}
              onChange={(event) =>
                onChange({ capacity: event.target.value as CapacityRange })
              }
            >
              <option value="all">Any capacity</option>
              <option value="up-to-12000">Up to 12,000 BTU</option>
              <option value="12001-18000">12,001 – 18,000 BTU</option>
              <option value="18001-24000">18,001 – 24,000 BTU</option>
              <option value="above-24000">Above 24,000 BTU</option>
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend className="field-label">Price range</legend>
          <label className="block">
            <span className="sr-only">Filter by price range</span>
            <select
              className="field"
              value={filters.price}
              onChange={(event) => onChange({ price: event.target.value as PriceRange })}
            >
              <option value="all">Any price</option>
              <option value="under-3m">Under MWK 3,000,000</option>
              <option value="3m-3.5m">MWK 3,000,000 – 3,500,000</option>
              <option value="over-3.5m">Above MWK 3,500,000</option>
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend className="field-label">Inverter</legend>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'All' },
              { value: 'inverter', label: 'Inverter' },
              { value: 'non-inverter', label: 'Non-inverter' }
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  onChange({ inverter: option.value as ProductFilterState['inverter'] })
                }
                aria-pressed={filters.inverter === option.value}
                className={pillClass(filters.inverter === option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="border-t border-hairline pt-5">
          <legend className="field-label">Availability</legend>
          <label className="flex cursor-pointer items-center gap-3 text-[13px] font-medium text-body">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--brand)]"
              checked={filters.availability === 'in-stock'}
              onChange={(event) =>
                onChange({ availability: event.target.checked ? 'in-stock' : 'all' })
              }
            />
            Show in-stock systems only
          </label>
        </fieldset>
      </div>
    </div>
  );
};

export default ProductFilters;
