import { Wind, Droplet, Flame, Feather, Maximize } from 'lucide-react';
import { FabricProperty } from '../types/fabric';

interface PropertyIconProps {
  property: FabricProperty;
  className?: string;
}

export function PropertyIcon({ property, className = 'w-4 h-4' }: PropertyIconProps) {
  switch (property) {
    case 'Breathable':
      return <Wind className={className} />;
    case 'Water-resistant':
      return <Droplet className={className} />;
    case 'Warm':
      return <Flame className={className} />;
    case 'Lightweight':
      return <Feather className={className} />;
    case 'Stretch':
      return <Maximize className={className} />;
    default:
      return null;
  }
}
