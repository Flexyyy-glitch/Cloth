import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Minus } from 'lucide-react';
import { Fabric } from '../types/fabric';

interface CompareModeProps {
  fabrics: Fabric[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CompareMode({ fabrics, onClose, onRemove }: CompareModeProps) {
  if (fabrics.length === 0) return null;

  const specs = [
    { key: 'type', label: 'Type' },
    { key: 'composition', label: 'Composition' },
    { key: 'weight', label: 'Weight (g/m²)' },
    { key: 'threadCount', label: 'Thread Count' },
    { key: 'drapeRating', label: 'Drape Rating' },
    { key: 'finish', label: 'Finish' },
    { key: 'stretch', label: 'Stretch' },
    { key: 'pricePerMeter', label: 'Price per Meter' },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 overflow-y-auto"
      >
        <div className="min-h-screen p-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="bg-[var(--surface)] rounded-t-lg p-6 flex items-center justify-between">
              <h2 
                style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px' }}
              >
                Compare Materials
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-black/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Comparison Table */}
            <div className="bg-[var(--bg-warm)] overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="p-4 text-left bg-[var(--surface)] sticky left-0">
                      <span 
                        className="uppercase tracking-wider"
                        style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                      >
                        Specification
                      </span>
                    </th>
                    {fabrics.map((fabric) => (
                      <th key={fabric.id} className="p-4 min-w-[250px]">
                        <div className="relative">
                          <div
                            className="h-32 bg-cover bg-center rounded-lg mb-3"
                            style={{ backgroundImage: `url(${fabric.image})` }}
                          />
                          <button
                            onClick={() => onRemove(fabric.id)}
                            className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full hover:bg-red-500 hover:text-white transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <p 
                            style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px' }}
                          >
                            {fabric.name}
                          </p>
                          <p 
                            className="text-[var(--text-muted)]"
                            style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '12px' }}
                          >
                            {fabric.origin}
                          </p>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {specs.map((spec) => (
                    <tr key={spec.key} className="border-b border-[var(--border-subtle)]">
                      <td className="p-4 bg-[var(--surface)] sticky left-0">
                        <span 
                          className="text-[var(--text-muted)]"
                          style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                        >
                          {spec.label}
                        </span>
                      </td>
                      {fabrics.map((fabric) => (
                        <td key={fabric.id} className="p-4 text-center">
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}>
                            {getSpecValue(fabric, spec.key)}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                  
                  {/* Properties */}
                  <tr className="border-b border-[var(--border-subtle)]">
                    <td className="p-4 bg-[var(--surface)] sticky left-0">
                      <span 
                        className="text-[var(--text-muted)]"
                        style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                      >
                        Properties
                      </span>
                    </td>
                    {fabrics.map((fabric) => (
                      <td key={fabric.id} className="p-4">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {fabric.properties.map((prop) => (
                            <span
                              key={prop}
                              className="px-2 py-1 bg-[var(--accent)]/20 rounded text-[var(--text-primary)]"
                              style={{ fontSize: '11px' }}
                            >
                              {prop}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Feel */}
                  <tr className="border-b border-[var(--border-subtle)]">
                    <td className="p-4 bg-[var(--surface)] sticky left-0">
                      <span 
                        className="text-[var(--text-muted)]"
                        style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                      >
                        Feel
                      </span>
                    </td>
                    {fabrics.map((fabric) => (
                      <td key={fabric.id} className="p-4">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {fabric.feel.map((feel) => (
                            <span
                              key={feel}
                              className="px-2 py-1 bg-white/50 rounded"
                              style={{ fontSize: '11px' }}
                            >
                              {feel}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Suggested Garments */}
                  <tr>
                    <td className="p-4 bg-[var(--surface)] sticky left-0">
                      <span 
                        className="text-[var(--text-muted)]"
                        style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                      >
                        Suggested For
                      </span>
                    </td>
                    {fabrics.map((fabric) => (
                      <td key={fabric.id} className="p-4">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {fabric.suggestedGarments.map((garment) => (
                            <span
                              key={garment}
                              className="px-2 py-1 bg-white/50 rounded"
                              style={{ fontSize: '11px' }}
                            >
                              {garment}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function getSpecValue(fabric: Fabric, key: string): string {
  switch (key) {
    case 'type':
      return fabric.type;
    case 'composition':
      return fabric.composition;
    case 'weight':
      return fabric.weight.toString();
    case 'threadCount':
      return fabric.threadCount ? fabric.threadCount.toString() : '—';
    case 'drapeRating':
      return `${fabric.drapeRating}/10`;
    case 'finish':
      return fabric.finish;
    case 'stretch':
      return fabric.stretch || '—';
    case 'pricePerMeter':
      return `$${fabric.pricePerMeter}`;
    default:
      return '—';
  }
}
