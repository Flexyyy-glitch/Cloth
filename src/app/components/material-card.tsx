import { motion } from 'motion/react';
import { Heart, Shirt, Wind, Droplet, Flame, Feather, ShoppingBag } from 'lucide-react';
import { Fabric } from '../types/fabric';
import { useState } from 'react';

interface MaterialCardProps {
  fabric: Fabric;
  onClick: () => void;
  onAddToBoard: (e: React.MouseEvent) => void;
  onAddToCart: (e: React.MouseEvent) => void;
  isInBoard: boolean;
  isInCart: boolean;
}

export function MaterialCard({ fabric, onClick, onAddToBoard, onAddToCart, isInBoard, isInCart }: MaterialCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getPropertyIcon = (property: string) => {
    switch (property) {
      case 'Breathable':
        return <Wind className="w-3 h-3" />;
      case 'Water-resistant':
        return <Droplet className="w-3 h-3" />;
      case 'Warm':
        return <Flame className="w-3 h-3" />;
      case 'Lightweight':
        return <Feather className="w-3 h-3" />;
      default:
        return <Shirt className="w-3 h-3" />;
    }
  };

  return (
    <motion.div
      className="bg-[var(--surface)] rounded-lg overflow-hidden cursor-pointer group relative"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[var(--muted)]">
        <motion.div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${fabric.image})` }}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6 }}
        />
        
        {/* Add to Board Button */}
        <button
          onClick={onAddToBoard}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
            isInBoard 
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white/90 text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isInBoard ? 'fill-current' : ''}`} />
        </button>

        {/* Add to Cart Button */}
        <button
          onClick={onAddToCart}
          className={`absolute top-3 right-14 p-2 rounded-full transition-all ${
            isInCart
              ? 'bg-[var(--accent)] text-white'
              : 'bg-white/90 text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-white'
          }`}
        >
          <ShoppingBag className={`w-4 h-4`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 
          className="mb-1"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px' }}
        >
          {fabric.name}
        </h3>
        
        <p 
          className="text-[var(--text-muted)] mb-3"
          style={{ fontFamily: "'Roboto Mono', monospace", fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
        >
          {fabric.origin}
        </p>

        {/* Properties */}
        <div className="flex flex-wrap gap-2 mb-3">
          {fabric.properties.slice(0, 3).map((prop) => (
            <div
              key={prop}
              className="flex items-center gap-1 px-2 py-1 bg-white/50 rounded text-[var(--text-muted)]"
              style={{ fontSize: '11px' }}
            >
              {getPropertyIcon(prop)}
              <span>{prop}</span>
            </div>
          ))}
        </div>

        {/* Specs */}
        <div className="flex items-center justify-between text-[var(--text-muted)] mb-3" style={{ fontSize: '13px' }}>
          <span style={{ fontFamily: "'Roboto Mono', monospace" }}>{fabric.weight}g/m²</span>
          <span>{fabric.composition.split(',')[0]}</span>
        </div>

        {/* Price */}
        <div 
          className="text-[var(--text-primary)]"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px' }}
        >
          ${fabric.pricePerMeter}/m
        </div>
      </div>
    </motion.div>
  );
}
