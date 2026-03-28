import { Fabric } from '../types/fabric';
import { MaterialCard } from './material-card';

interface MaterialGridProps {
  fabrics: Fabric[];
  onCardClick: (fabric: Fabric) => void;
  onAddToBoard?: (fabric: Fabric) => void;
  onAddToCart: (fabric: Fabric) => void;
  boardIds?: string[];
  cartIds: string[];
}

export function MaterialGrid({ fabrics, onCardClick, onAddToBoard, onAddToCart, boardIds, cartIds }: MaterialGridProps) {
  if (fabrics.length === 0) {
    return (
      <div className="text-center py-20">
        <p 
          className="text-[var(--text-muted)]"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px' }}
        >
          No fabrics match your filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {fabrics.map((fabric) => (
        <MaterialCard
          key={fabric.id}
          fabric={fabric}
          onClick={() => onCardClick(fabric)}
          onAddToBoard={(e) => {
            e.stopPropagation();
            onAddToBoard?.(fabric);
          }}
          onAddToCart={(e) => {
            e.stopPropagation();
            onAddToCart(fabric);
          }}
          isInBoard={boardIds?.includes(fabric.id) ?? false}
          isInCart={cartIds.includes(fabric.id)}
        />
      ))}
    </div>
  );
}
