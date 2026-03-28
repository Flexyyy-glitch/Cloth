import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { Fabric } from '../types/fabric';

export interface CartItem {
  fabric: Fabric;
  quantity: number; // meters
}

interface ShoppingCartProps {
  items: CartItem[];
  onUpdateQuantity: (fabricId: string, quantity: number) => void;
  onRemove: (fabricId: string) => void;
  onClear: () => void;
}

export function ShoppingCart({ items, onUpdateQuantity, onRemove, onClear }: ShoppingCartProps) {
  const [isOpen, setIsOpen] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.fabric.pricePerMeter * item.quantity, 0);

  return (
    <>
      {/* Cart Toggle Button - top right, next to mood board */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-colors"
        style={{
          backgroundColor: 'var(--accent)',
          color: 'var(--text-primary)',
          fontFamily: "'Roboto Mono', monospace",
          fontSize: '12px',
        }}
      >
        <ShoppingBag className="w-5 h-5" />
        {totalItems > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center justify-center w-5 h-5 rounded-full text-white text-[10px] font-bold"
            style={{ backgroundColor: '#d4183d' }}
          >
            {totalItems}
          </motion.span>
        )}
      </motion.button>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />

            {/* Cart Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full md:w-[420px] z-50 overflow-hidden flex flex-col shadow-2xl border-l"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between p-6 border-b"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '22px',
                      color: 'var(--text-primary)',
                    }}
                  >
                    Shopping Cart
                  </h2>
                  {items.length > 0 && (
                    <span
                      className="px-2 py-0.5 rounded-full text-white text-[11px]"
                      style={{ backgroundColor: 'var(--accent)', fontFamily: "'Roboto Mono', monospace" }}
                    >
                      {items.length}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-black/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag
                      className="w-14 h-14 mx-auto mb-4"
                      style={{ color: 'var(--text-muted)', opacity: 0.4 }}
                    />
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: 'var(--text-muted)',
                        fontSize: '15px',
                      }}
                    >
                      Your cart is empty
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: 'var(--text-muted)',
                        fontSize: '13px',
                        opacity: 0.7,
                      }}
                    >
                      Browse fabrics and add them to your cart
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <AnimatePresence>
                      {items.map((item) => (
                        <motion.div
                          key={item.fabric.id}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                          className="flex gap-4 p-4 rounded-lg"
                          style={{
                            backgroundColor: 'var(--bg-warm)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          {/* Fabric Image */}
                          <div
                            className="w-20 h-20 rounded-md bg-cover bg-center flex-shrink-0"
                            style={{ backgroundImage: `url(${item.fabric.image})` }}
                          />

                          {/* Details */}
                          <div className="flex-1 min-w-0">
                            <h4
                              className="truncate mb-1"
                              style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: '16px',
                                color: 'var(--text-primary)',
                              }}
                            >
                              {item.fabric.name}
                            </h4>
                            <p
                              style={{
                                fontFamily: "'Roboto Mono', monospace",
                                fontSize: '12px',
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                              }}
                            >
                              ${item.fabric.pricePerMeter}/m
                            </p>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2 mt-3">
                              <button
                                onClick={() =>
                                  onUpdateQuantity(item.fabric.id, Math.max(1, item.quantity - 1))
                                }
                                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-black/10 transition-colors"
                                style={{
                                  border: '1px solid var(--border-subtle)',
                                }}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span
                                className="w-10 text-center"
                                style={{
                                  fontFamily: "'Roboto Mono', monospace",
                                  fontSize: '14px',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {item.quantity}m
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.fabric.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-black/10 transition-colors"
                                style={{
                                  border: '1px solid var(--border-subtle)',
                                }}
                              >
                                <Plus className="w-3 h-3" />
                              </button>

                              <button
                                onClick={() => onRemove(item.fabric.id)}
                                className="ml-auto p-1.5 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Line Total */}
                          <div
                            className="text-right flex-shrink-0 self-start"
                            style={{
                              fontFamily: "'Playfair Display', serif",
                              fontSize: '16px',
                              color: 'var(--text-primary)',
                            }}
                          >
                            ${(item.fabric.pricePerMeter * item.quantity).toFixed(0)}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div
                  className="p-6 border-t"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface)' }}
                >
                  {/* Total */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '14px',
                        color: 'var(--text-muted)',
                      }}
                    >
                      Total ({totalItems}m)
                    </span>
                    <span
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: '24px',
                        color: 'var(--text-primary)',
                      }}
                    >
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  {/* Actions */}
                  <button
                    className="w-full py-3 rounded-md text-white transition-colors mb-2 flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: 'var(--accent)',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '15px',
                      fontWeight: 500,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent-hover)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Checkout
                  </button>
                  <button
                    onClick={onClear}
                    className="w-full py-2 rounded-md transition-colors text-center"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#d4183d')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    Clear cart
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
