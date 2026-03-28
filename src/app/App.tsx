import { useState, useMemo } from 'react';
import { Header } from './components/header';
import { Hero } from './components/hero';
import { FilterBar } from './components/filter-bar';
import { MaterialGrid } from './components/material-grid';
import { MaterialDetailDrawer } from './components/material-detail-drawer';
import { CompareMode } from './components/compare-mode';
import { CartItem } from './components/shopping-cart';
import { Footer } from './components/footer';
import { fabricsData } from './data/fabrics';
import { Fabric, FabricType, FabricProperty, Season } from './types/fabric';
import { toast, Toaster } from 'sonner';
import { ArrowLeftRight } from 'lucide-react';

export default function App() {
  // Filter state
  const [selectedTypes, setSelectedTypes] = useState<FabricType[]>([]);
  const [selectedProperties, setSelectedProperties] = useState<FabricProperty[]>([]);
  const [selectedSeasons, setSelectedSeasons] = useState<Season[]>([]);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'weight' | 'popularity'>('popularity');

  // UI state
  const [selectedFabric, setSelectedFabric] = useState<Fabric | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Filter and sort fabrics
  const filteredFabrics = useMemo(() => {
    let filtered = [...fabricsData];

    // Apply type filter
    if (selectedTypes.length > 0) {
      filtered = filtered.filter((f) => selectedTypes.includes(f.type));
    }

    // Apply property filter
    if (selectedProperties.length > 0) {
      filtered = filtered.filter((f) =>
        selectedProperties.every((prop) => f.properties.includes(prop))
      );
    }

    // Apply season filter
    if (selectedSeasons.length > 0) {
      filtered = filtered.filter((f) =>
        selectedSeasons.some((season) => f.season.includes(season))
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.pricePerMeter - b.pricePerMeter);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.pricePerMeter - a.pricePerMeter);
        break;
      case 'weight':
        filtered.sort((a, b) => a.weight - b.weight);
        break;
      case 'popularity':
        // Keep original order (mock popularity)
        break;
    }

    return filtered;
  }, [selectedTypes, selectedProperties, selectedSeasons, sortBy]);


  // Get compare fabrics
  const compareFabrics = useMemo(() => {
    return fabricsData.filter((f) => compareIds.includes(f.id));
  }, [compareIds]);

  // Handlers
  const handleTypeToggle = (type: FabricType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handlePropertyToggle = (property: FabricProperty) => {
    setSelectedProperties((prev) =>
      prev.includes(property) ? prev.filter((p) => p !== property) : [...prev, property]
    );
  };

  const handleSeasonToggle = (season: Season) => {
    setSelectedSeasons((prev) =>
      prev.includes(season) ? prev.filter((s) => s !== season) : [...prev, season]
    );
  };


  const handleAddToCompare = (fabric: Fabric) => {
    if (compareIds.includes(fabric.id)) {
      setCompareIds((prev) => prev.filter((id) => id !== fabric.id));
    } else if (compareIds.length < 3) {
      setCompareIds((prev) => [...prev, fabric.id]);
      toast.success(`${fabric.name} added to comparison`);
    } else {
      toast.error('You can only compare up to 3 materials');
    }
  };

  const handleRemoveFromCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((fid) => fid !== id));
  };

  const handleOpenCompare = () => {
    if (compareIds.length < 2) {
      toast.error('Select at least 2 materials to compare');
      return;
    }
    setIsCompareMode(true);
  };

  // Cart handlers
  const handleAddToCart = (fabric: Fabric) => {
    const existing = cartItems.find((item) => item.fabric.id === fabric.id);
    if (existing) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.fabric.id === fabric.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
      toast.success(`Added another meter of ${fabric.name}`);
    } else {
      setCartItems((prev) => [...prev, { fabric, quantity: 1 }]);
      toast.success(`${fabric.name} added to cart`);
    }
  };

  const handleUpdateCartQuantity = (fabricId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.fabric.id === fabricId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (fabricId: string) => {
    const item = cartItems.find((i) => i.fabric.id === fabricId);
    setCartItems((prev) => prev.filter((i) => i.fabric.id !== fabricId));
    if (item) {
      toast.success(`${item.fabric.name} removed from cart`);
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
    toast.success('Cart cleared');
  };

  // Theme toggle
  const handleToggleTheme = () => {
    const next = !isDarkTheme;
    setIsDarkTheme(next);
    document.documentElement.classList.toggle('dark', next);
  };


  const cartIds = cartItems.map((item) => item.fabric.id);

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--bg-warm)' }}>
      {/* Grainy texture overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10">
        <Header
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          isDark={isDarkTheme}
          onToggleTheme={handleToggleTheme}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <Hero />
        
        <FilterBar
          selectedTypes={selectedTypes}
          selectedProperties={selectedProperties}
          selectedSeasons={selectedSeasons}
          sortBy={sortBy}
          onTypeToggle={handleTypeToggle}
          onPropertyToggle={handlePropertyToggle}
          onSeasonToggle={handleSeasonToggle}
          onSortChange={setSortBy}
        />

        <div className="max-w-7xl mx-auto px-6 py-12 pb-24">
          {/* Compare Mode Button */}
          {compareIds.length > 0 && (
            <div className="mb-6 flex justify-end">
              <button
                onClick={handleOpenCompare}
                className="flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-[var(--text-primary)] rounded-md hover:bg-[var(--accent-hover)] transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <ArrowLeftRight className="w-5 h-5" />
                Compare ({compareIds.length})
              </button>
            </div>
          )}

          <MaterialGrid
            fabrics={filteredFabrics}
            onCardClick={setSelectedFabric}
            onAddToCart={handleAddToCart}
            cartIds={cartIds}
          />
        </div>
      </div>

      {/* Material Detail Drawer */}
      <MaterialDetailDrawer
        fabric={selectedFabric}
        onClose={() => setSelectedFabric(null)}
      />


      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={() => setIsCartOpen(false)}
          />
          <div
            className="fixed right-0 top-0 h-full w-full md:w-[420px] z-50 overflow-hidden flex flex-col shadow-2xl border-l"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {/* Cart Header */}
            <div
              className="flex items-center justify-between p-6 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-3">
                <h2
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '22px',
                    color: 'var(--text-primary)',
                  }}
                >
                  Shopping Cart
                </h2>
                {cartItems.length > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full text-white text-[11px]"
                    style={{ backgroundColor: 'var(--accent)', fontFamily: "'Roboto Mono', monospace" }}
                  >
                    {cartItems.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-black/5 transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                ✕
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-16">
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
                  {cartItems.map((item) => (
                    <div
                      key={item.fabric.id}
                      className="flex gap-4 p-4 rounded-lg"
                      style={{
                        backgroundColor: 'var(--bg-warm)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div
                        className="w-20 h-20 rounded-md bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url(${item.fabric.image})` }}
                      />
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
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => handleUpdateCartQuantity(item.fabric.id, Math.max(1, item.quantity - 1))}
                            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-black/10 transition-colors"
                            style={{ border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                          >
                            −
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
                            onClick={() => handleUpdateCartQuantity(item.fabric.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-black/10 transition-colors"
                            style={{ border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                          >
                            +
                          </button>
                          <button
                            onClick={() => handleRemoveFromCart(item.fabric.id)}
                            className="ml-auto p-1.5 rounded-md hover:bg-red-500/10 hover:text-red-500 transition-colors"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            ✕
                          </button>
                        </div>
                      </div>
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
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div
                className="p-6 border-t"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface)' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Total ({cartItems.reduce((s, i) => s + i.quantity, 0)}m)
                  </span>
                  <span
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '24px',
                      color: 'var(--text-primary)',
                    }}
                  >
                    ${cartItems.reduce((s, i) => s + i.fabric.pricePerMeter * i.quantity, 0).toFixed(2)}
                  </span>
                </div>
                <button
                  className="w-full py-3 rounded-md text-white transition-colors mb-2"
                  style={{
                    backgroundColor: 'var(--accent)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '15px',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
                >
                  Checkout
                </button>
                <button
                  onClick={handleClearCart}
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
          </div>
        </>
      )}

      {/* Footer */}
      <Footer />

      {/* Compare Mode */}
      {isCompareMode && (
        <CompareMode
          fabrics={compareFabrics}
          onClose={() => setIsCompareMode(false)}
          onRemove={handleRemoveFromCompare}
        />
      )}

      {/* Toast Notifications */}
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: 'var(--surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          },
        }}
      />
    </div>
  );
}