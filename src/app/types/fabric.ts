export type FabricType = 'Cotton' | 'Linen' | 'Silk' | 'Wool' | 'Synthetic' | 'Blends';
export type FabricProperty = 'Breathable' | 'Stretch' | 'Warm' | 'Lightweight' | 'Water-resistant';
export type Season = 'Spring/Summer' | 'Fall/Winter' | 'All-season';
export type GarmentType = 'Shirt' | 'Coat' | 'Trousers' | 'Dress' | 'Jacket';
export type Feel = 'Structured' | 'Fluid' | 'Crisp' | 'Soft' | 'Substantial';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Fabric {
  id: string;
  name: string;
  image: string;
  origin: string;
  type: FabricType;
  properties: FabricProperty[];
  season: Season[];
  weight: number; // g/m²
  composition: string;
  threadCount?: number;
  stretch?: string;
  drapeRating: number; // 1-10
  finish: string;
  feel: Feel[];
  suggestedGarments: GarmentType[];
  pricePerMeter: number;
  colors: ColorVariant[];
  relatedIds?: string[];
}
