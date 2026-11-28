import { AirVent, CookingPot, LayoutGrid, Refrigerator, Speaker, Tv, WashingMachine, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  'Refrigeración': Refrigerator,
  Lavado: WashingMachine,
  Cocina: CookingPot,
  Televisores: Tv,
  Audio: Speaker,
  'Climatización': AirVent,
};

export function categoryIcon(nombre?: string): LucideIcon {
  return (nombre && ICONS[nombre]) || LayoutGrid;
}
