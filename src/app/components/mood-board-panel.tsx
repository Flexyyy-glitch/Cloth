import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, Download, Share2, Sparkles, ShoppingBag } from 'lucide-react';
import { Fabric } from '../types/fabric';
import Masonry from 'react-responsive-masonry';

interface MoodBoardPanelProps {
  fabrics: Fabric[];
  onRemove: (id: string) => void;
  onAddToCart?: (id: string) => void;
  onExport: () => void;
  onShare: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function MoodBoardPanel({ fabrics, onRemove, onExport, onShare, onAddToCart, isOpen, onToggle }: MoodBoardPanelProps) {
  // Calculate harmony score (mock logic)
  const harmonyScore = fabrics.length >= 2 ? 'Great pairing' : fabrics.length === 1 ? 'Add more' : 'Empty';

  return (
    <>
      {/* Toggle Button - visible when panel is closed */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggle}
          className="fixed right-28 top-5 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-colors"
          style={{
            backgroundColor: 'var(--surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Sparkles className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <span style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '12px' }}>
            MOOD BOARD
          </span>
          {fabrics.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center justify-center w-5 h-5 rounded-full text-white text-[10px] font-bold"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {fabrics.length}
            </motion.span>
          )}
        </motion.button>
      )}

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={onToggle}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-[var(--surface)] shadow-2xl z-50 overflow-y-auto border-l border-[var(--border-subtle)]"
            >
            {/* Header */}
            <div className="sticky top-0 bg-[var(--surface)] border-b border-[var(--border-subtle)] p-6 z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px' }}
                >
                  Mood Board
                </h2>
                <button
                  onClick={onToggle}
                  className="p-2 hover:bg-black/5 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Harmony Score */}
              {fabrics.length > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                  <span 
                    className="text-[var(--accent)]"
                    style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '13px' }}
                  >
                    {harmonyScore}
                  </span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={onExport}
                  disabled={fabrics.length === 0}
                  className="flex-1 px-4 py-2 bg-[var(--accent)] text-[var(--text-primary)] rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px' }}
                >
                  <Download className="w-4 h-4" />
                  Export PDF
                </button>
                <button
                  onClick={onShare}
                  disabled={fabrics.length === 0}
                  className="px-4 py-2 border border-[var(--border-subtle)] rounded-md hover:bg-black/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {fabrics.length === 0 ? (
                <div className="text-center py-12">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-[var(--text-muted)]" />
                  <p 
                    className="text-[var(--text-muted)]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Add fabrics to create your mood board
                  </p>
                </div>
              ) : (
                <Masonry columnsCount={2} gutter="12px">
                  {fabrics.map((fabric, idx) => (
                    <motion.div
                      key={fabric.id}
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 10 }}
                      className="relative group"
                    >
                      <div className="relative rounded-lg overflow-hidden">
                        <img
                          src={fabric.image}
                          alt={fabric.name}
                          className="w-full block object-cover rounded-lg"
                          style={{ minHeight: '120px' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <p 
                              className="text-white mb-1"
                              style={{ fontFamily: "'Playfair Display', serif", fontSize: '14px' }}
                            >
                              {fabric.name}
                            </p>
                            <p 
                              className="text-white/80"
                              style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '11px' }}
                            >
                              ${fabric.pricePerMeter}/m
                            </p>
                          </div>
                        </div>
                        {onAddToCart && (
                          <button
                            onClick={() => onAddToCart(fabric.id)}
                            className="absolute top-2 left-2 p-1.5 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[var(--accent)] hover:text-white"
                            title="Move to cart"
                          >
                            <ShoppingBag className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          onClick={() => onRemove(fabric.id)}
                          className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </Masonry>
              )}
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
