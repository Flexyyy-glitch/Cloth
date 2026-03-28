import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, X } from 'lucide-react';
import { FabricType, FabricProperty, Season } from '../types/fabric';

interface FilterBarProps {
  selectedTypes: FabricType[];
  selectedProperties: FabricProperty[];
  selectedSeasons: Season[];
  sortBy: 'price-asc' | 'price-desc' | 'weight' | 'popularity';
  onTypeToggle: (type: FabricType) => void;
  onPropertyToggle: (property: FabricProperty) => void;
  onSeasonToggle: (season: Season) => void;
  onSortChange: (sort: 'price-asc' | 'price-desc' | 'weight' | 'popularity') => void;
}

export function FilterBar({
  selectedTypes,
  selectedProperties,
  selectedSeasons,
  sortBy,
  onTypeToggle,
  onPropertyToggle,
  onSeasonToggle,
  onSortChange,
}: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const types: FabricType[] = ['Cotton', 'Linen', 'Silk', 'Wool', 'Synthetic', 'Blends'];
  const properties: FabricProperty[] = ['Breathable', 'Stretch', 'Warm', 'Lightweight', 'Water-resistant'];
  const seasons: Season[] = ['Spring/Summer', 'Fall/Winter', 'All-season'];

  const activeCount = selectedTypes.length + selectedProperties.length + selectedSeasons.length + (sortBy !== 'popularity' ? 1 : 0);

  return (
    <div
      className="border-b"
      style={{
        backgroundColor: 'var(--bg-warm)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 w-full py-3 transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span
            style={{
              fontFamily: "'Roboto Mono', monospace",
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Filters & Sort
          </span>
          {activeCount > 0 && (
            <span
              className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-white text-[10px] font-bold"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {activeCount}
            </span>
          )}
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="ml-auto"
            style={{ color: 'var(--text-muted)', fontSize: '12px' }}
          >
            ▾
          </motion.span>
        </button>

        {/* Collapsible Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="pb-5 pt-1">
                {/* Type Filter */}
                <div className="mb-4">
                  <label
                    className="block mb-2 uppercase tracking-wider"
                    style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}
                  >
                    By Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {types.map((type) => (
                      <FilterChip
                        key={type}
                        label={type}
                        active={selectedTypes.includes(type)}
                        onClick={() => onTypeToggle(type)}
                      />
                    ))}
                  </div>
                </div>

                {/* Property & Season & Sort */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label
                      className="block mb-2 uppercase tracking-wider"
                      style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}
                    >
                      By Property
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {properties.map((property) => (
                        <FilterChip
                          key={property}
                          label={property}
                          active={selectedProperties.includes(property)}
                          onClick={() => onPropertyToggle(property)}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      className="block mb-2 uppercase tracking-wider"
                      style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}
                    >
                      By Season
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {seasons.map((season) => (
                        <FilterChip
                          key={season}
                          label={season}
                          active={selectedSeasons.includes(season)}
                          onClick={() => onSeasonToggle(season)}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      className="block mb-2 uppercase tracking-wider"
                      style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}
                    >
                      Sort
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <FilterChip label="Price ↑" active={sortBy === 'price-asc'} onClick={() => onSortChange('price-asc')} />
                      <FilterChip label="Price ↓" active={sortBy === 'price-desc'} onClick={() => onSortChange('price-desc')} />
                      <FilterChip label="Weight" active={sortBy === 'weight'} onClick={() => onSortChange('weight')} />
                      <FilterChip label="Popular" active={sortBy === 'popularity'} onClick={() => onSortChange('popularity')} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full border transition-all ${
        active
          ? 'bg-[var(--accent)] text-[var(--text-primary)] border-[var(--accent)]'
          : 'bg-transparent text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--accent)]'
      }`}
      style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}
