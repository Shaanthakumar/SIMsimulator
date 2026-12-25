import {
  Car,
  Plane,
  Rocket,
  Ship,
  TrainFront,
  Truck,
  Waves,
} from 'lucide-react';
import type { SimulatorCategory } from '../../types/simulator';

interface CategoryIconProps {
  category: SimulatorCategory;
  size?: number;
}

export function CategoryIcon({ category, size = 24 }: CategoryIconProps) {
  switch (category) {
    case 'Flight':
      return <Plane size={size} aria-hidden="true" />;
    case 'Train':
      return <TrainFront size={size} aria-hidden="true" />;
    case 'Ship':
      return <Ship size={size} aria-hidden="true" />;
    case 'Car':
      return <Car size={size} aria-hidden="true" />;
    case 'Space':
      return <Rocket size={size} aria-hidden="true" />;
    case 'Truck':
      return <Truck size={size} aria-hidden="true" />;
    case 'Ocean':
      return <Waves size={size} aria-hidden="true" />;
  }
}
