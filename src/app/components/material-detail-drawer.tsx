import { motion, AnimatePresence } from 'motion/react';
import { X, Shirt, Flame, Wind, Droplet, Feather, Package } from 'lucide-react';
import { Fabric } from '../types/fabric';
import { fabricsData } from '../data/fabrics';

interface MaterialDetailDrawerProps {
  fabric: Fabric | null;
  onClose: () => void;
  onAddToBoard?: (fabric: Fabric) => void;
  isInBoard?: boolean;
}

export function MaterialDetailDrawer({ fabric, onClose, onAddToBoard, isInBoard }: MaterialDetailDrawerProps) {
  if (!fabric) return null;

  const relatedFabrics = fabric.relatedIds
    ? fabricsData.filter((f) => fabric.relatedIds?.includes(f.id))
    : [];

  const getGarmentIcon = (garment: string) => {
    return <Shirt className="w-5 h-5" />;
  };

  return (
    <AnimatePresence>
      {fabric && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-[var(--surface)] shadow-2xl z-50 overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-black/5 rounded-full transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Hero Image */}
            <div className="relative h-80 bg-cover bg-center" style={{ backgroundImage: `url(${fabric.image})` }}>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--surface)]" />
            </div>

            {/* Content */}
            <div className="p-8 -mt-20 relative z-10">
              <h2 
                className="mb-2"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px' }}
              >
                {fabric.name}
              </h2>
              
              <p 
                className="text-[var(--text-muted)] mb-6"
                style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
              >
                {fabric.origin}
              </p>

              {/* Price & CTA */}
              <div className="flex items-center justify-between mb-8 pb-8 border-b border-[var(--border-subtle)]">
                <div 
                  className="text-[var(--text-primary)]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px' }}
                >
                  ${fabric.pricePerMeter}/m
                </div>
                {onAddToBoard && (
                  <button
                    onClick={() => onAddToBoard(fabric)}
                    className={`px-6 py-3 rounded-md transition-colors ${
                      isInBoard
                        ? 'bg-[var(--text-primary)] text-[var(--bg-warm)]'
                        : 'bg-[var(--accent)] text-[var(--text-primary)] hover:bg-[var(--accent-hover)]'
                    }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {isInBoard ? 'In Mood Board' : 'Add to Board'}
                  </button>
                )}
                </div>

              {/* Specs */}
              <div className="mb-8">
                <h3 
                  className="mb-4 uppercase tracking-wider"
                  style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                >
                  Full Specifications
                </h3>
                <div className="space-y-3">
                  <SpecRow label="Composition" value={fabric.composition} />
                  <SpecRow label="Weight" value={`${fabric.weight} g/m²`} />
                  {fabric.threadCount && <SpecRow label="Thread Count" value={fabric.threadCount.toString()} />}
                  <SpecRow label="Finish" value={fabric.finish} />
                  {fabric.stretch && <SpecRow label="Stretch" value={fabric.stretch} />}
                  <SpecRow label="Drape Rating" value={`${fabric.drapeRating}/10`} />
                </div>
              </div>

              {/* Feel Descriptors */}
              <div className="mb-8">
                <h3 
                  className="mb-4 uppercase tracking-wider"
                  style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                >
                  Feel
                </h3>
                <div className="flex flex-wrap gap-2">
                  {fabric.feel.map((feel) => (
                    <div
                      key={feel}
                      className="px-4 py-2 bg-white/50 rounded-full text-[var(--text-primary)]"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                    >
                      {feel}
                    </div>
                  ))}
                </div>
              </div>

              {/* Color Variants */}
              <div className="mb-8">
                <h3 
                  className="mb-4 uppercase tracking-wider"
                  style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                >
                  Color Variants
                </h3>
                <div className="flex gap-3">
                  {fabric.colors.map((color) => (
                    <div key={color.name} className="text-center">
                      <div
                        className="w-12 h-12 rounded-full border-2 border-[var(--border-subtle)] mb-2"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p 
                        className="text-[var(--text-muted)]" 
                        style={{ fontSize: '12px' }}
                      >
                        {color.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested Garments */}
              <div className="mb-8">
                <h3 
                  className="mb-4 uppercase tracking-wider"
                  style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                >
                  Suggested Garments
                </h3>
                <div className="flex flex-wrap gap-3">
                  {fabric.suggestedGarments.map((garment) => (
                    <div
                      key={garment}
                      className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-md"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                    >
                      {getGarmentIcon(garment)}
                      {garment}
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Materials */}
              {relatedFabrics.length > 0 && (
                <div>
                  <h3 
                    className="mb-4 uppercase tracking-wider"
                    style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                  >
                    Related Materials
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {relatedFabrics.map((related) => (
                      <div
                        key={related.id}
                        className="cursor-pointer group"
                        onClick={(e) => {
                          e.stopPropagation();
                          // This would normally update the selected fabric
                        }}
                      >
                        <div
                          className="aspect-square bg-cover bg-center rounded-lg mb-2 group-hover:scale-105 transition-transform"
                          style={{ backgroundImage: `url(${related.image})` }}
                        />
                        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '16px' }}>
                          {related.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-[var(--border-subtle)]">
      <span 
        className="text-[var(--text-muted)]"
        style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
      >
        {label}
      </span>
      <span 
        className="text-[var(--text-primary)]"
        style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
      >
        {value}
      </span>
    </div>
  );
}
