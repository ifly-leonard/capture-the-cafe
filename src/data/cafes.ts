/**
 * Seed data: 20 static café markers around Chennai.
 * Dummy names, areas, and workability scores for Phase 0 MVP.
 */

export interface Cafe {
  id: string;
  name: string;
  lat: number;
  lng: number;
  area: string;
  workabilityScore: number; // 0–100, dummy
}

export const CAFES: Cafe[] = [
  { id: '1', name: 'Brew Room', lat: 13.0865, lng: 80.2542, area: 'Nungambakkam', workabilityScore: 82 },
  { id: '2', name: 'Chai Kings', lat: 13.0789, lng: 80.2681, area: 'T. Nagar', workabilityScore: 71 },
  { id: '3', name: 'Filter Coffee Co', lat: 13.0722, lng: 80.2612, area: 'Alwarpet', workabilityScore: 88 },
  { id: '4', name: 'Roast & Toast', lat: 13.0912, lng: 80.2421, area: 'Egmore', workabilityScore: 65 },
  { id: '5', name: 'Corner House', lat: 13.0687, lng: 80.2754, area: 'Adyar', workabilityScore: 79 },
  { id: '6', name: 'The Reading Room', lat: 13.0821, lng: 80.2633, area: 'Mylapore', workabilityScore: 91 },
  { id: '7', name: 'Cafe Noir', lat: 13.0755, lng: 80.2588, area: 'Royapettah', workabilityScore: 74 },
  { id: '8', name: 'Bean There', lat: 13.0889, lng: 80.2512, area: 'Purasawalkam', workabilityScore: 68 },
  { id: '9', name: 'Steam & Grind', lat: 13.0698, lng: 80.2489, area: 'Triplicane', workabilityScore: 76 },
  { id: '10', name: 'Urban Brew', lat: 13.0955, lng: 80.2712, area: 'Kilpauk', workabilityScore: 70 },
  { id: '11', name: 'Silent Brew', lat: 13.0644, lng: 80.2655, area: 'Besant Nagar', workabilityScore: 85 },
  { id: '12', name: 'Madras Coffee House', lat: 13.0798, lng: 80.2722, area: 'T. Nagar', workabilityScore: 69 },
  { id: '13', name: 'Wifi & Coffee', lat: 13.0733, lng: 80.2555, area: 'Alwarpet', workabilityScore: 93 },
  { id: '14', name: 'The Hive', lat: 13.0855, lng: 80.2599, area: 'Nungambakkam', workabilityScore: 81 },
  { id: '15', name: 'Chai Point Plus', lat: 13.0777, lng: 80.2622, area: 'Mylapore', workabilityScore: 72 },
  { id: '16', name: 'Third Wave', lat: 13.0692, lng: 80.2588, area: 'Adyar', workabilityScore: 86 },
  { id: '17', name: 'Corridor Cafe', lat: 13.0918, lng: 80.2477, area: 'Egmore', workabilityScore: 64 },
  { id: '18', name: 'Pause Cafe', lat: 13.0822, lng: 80.2566, area: 'Royapettah', workabilityScore: 78 },
  { id: '19', name: 'Work From Cafe', lat: 13.0677, lng: 80.2701, area: 'Adyar', workabilityScore: 90 },
  { id: '20', name: 'Brew & Code', lat: 13.0844, lng: 80.2611, area: 'Nungambakkam', workabilityScore: 84 },
];

/** Default map center (Chennai) and zoom for recenter (R). */
export const CHENNAI_CENTER = { lat: 13.0827, lng: 80.2707 } as const;
export const DEFAULT_ZOOM = 13;
