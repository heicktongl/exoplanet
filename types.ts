
export interface Exoplanet {
  id: string;
  name: string;
  type: 'Terrestrial' | 'Gas Giant' | 'Ice Giant' | 'Lava World' | 'Ocean World';
  description: string;
  distance: number; // in light years
  mass: number; // in Earth masses
  radius: number; // in Earth radii
  temperature: number; // in Kelvin
  orbitalPeriod: number; // in days
  discoveryYear: number;
  colorPrimary: string;
  colorSecondary: string;
  atmosphereDensity: number; // 0 to 1
  hasRings: boolean;
}

export interface PlanetState {
  currentPlanet: Exoplanet | null;
  loading: boolean;
  error: string | null;
}
