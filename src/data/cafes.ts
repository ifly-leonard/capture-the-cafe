/**
 * Seed data: 50 real cafés in Chennai.
 * Name, area, coordinates, and workability score derived from rating (rating × 20).
 */

export interface Cafe {
  id: string;
  name: string;
  lat: number;
  lng: number;
  area: string;
  workabilityScore: number; // 0–100, from rating
  /** Display name of current leader at this cafe (for leaderboard). */
  leader?: string;
}

/** First 25 cafes have leaders (Leo/Arun); rest are open for capture. */
export const CAFES: Cafe[] = [
  { id: '1', name: 'The Board Room', lat: 13.033, lng: 80.264, area: 'Mylapore', workabilityScore: 90, leader: 'Leo' },
  { id: '2', name: 'Backyard', lat: 13.001, lng: 80.256, area: 'Adyar', workabilityScore: 92, leader: 'Arun' },
  { id: '3', name: "Writer's Cafe", lat: 13.049, lng: 80.254, area: 'Gopalapuram', workabilityScore: 88, leader: 'Leo' },
  { id: '4', name: 'Beachville Coffee Roasters', lat: 13.033, lng: 80.250, area: 'Alwarpet', workabilityScore: 90, leader: 'Arun' },
  { id: '5', name: 'The Brew Room', lat: 13.042, lng: 80.258, area: 'Mylapore', workabilityScore: 88, leader: 'Leo' },
  { id: '6', name: 'Ciclo Cafe', lat: 13.018, lng: 80.242, area: 'Kotturpuram', workabilityScore: 86, leader: 'Arun' },
  { id: '7', name: 'Sortd Cafe', lat: 13.034, lng: 80.251, area: 'Alwarpet', workabilityScore: 84, leader: 'Leo' },
  { id: '8', name: 'Cafe Āve', lat: 12.999, lng: 80.268, area: 'Besant Nagar', workabilityScore: 90, leader: 'Arun' },
  { id: '9', name: 'Bask by Coffee?', lat: 13.041, lng: 80.245, area: 'Teynampet', workabilityScore: 86, leader: 'Leo' },
  { id: '10', name: 'Kup Cafe', lat: 13.060, lng: 80.245, area: 'Nungambakkam', workabilityScore: 88, leader: 'Arun' },
  { id: '11', name: 'Starbucks', lat: 13.032, lng: 80.249, area: 'Alwarpet', workabilityScore: 86, leader: 'Leo' },
  { id: '12', name: 'Starbucks', lat: 13.085, lng: 80.212, area: 'Anna Nagar', workabilityScore: 84, leader: 'Arun' },
  { id: '13', name: 'Starbucks', lat: 13.042, lng: 80.235, area: 'T. Nagar', workabilityScore: 88, leader: 'Leo' },
  { id: '14', name: 'Third Wave Coffee', lat: 13.006, lng: 80.257, area: 'Adyar', workabilityScore: 90, leader: 'Arun' },
  { id: '15', name: 'Third Wave Coffee', lat: 13.084, lng: 80.211, area: 'Anna Nagar', workabilityScore: 88, leader: 'Leo' },
  { id: '16', name: 'Amethyst - Wild Garden', lat: 13.054, lng: 80.258, area: 'Royapettah', workabilityScore: 86, leader: 'Arun' },
  { id: '17', name: 'Chamiers Cafe', lat: 13.029, lng: 80.250, area: 'RA Puram', workabilityScore: 84, leader: 'Leo' },
  { id: '18', name: 'The Entrance Cafe', lat: 13.080, lng: 80.241, area: 'Kilpauk', workabilityScore: 90, leader: 'Arun' },
  { id: '19', name: "11 O' Cafe", lat: 12.966, lng: 80.245, area: 'Kandanchavadi', workabilityScore: 82, leader: 'Leo' },
  { id: '20', name: 'Eclat Cafe', lat: 12.964, lng: 80.248, area: 'Perungudi', workabilityScore: 80, leader: 'Arun' },
  { id: '21', name: "Writer's Cafe", lat: 12.986, lng: 80.244, area: 'Tharamani', workabilityScore: 88, leader: 'Leo' },
  { id: '22', name: 'Cafe Noci', lat: 13.087, lng: 80.218, area: 'Anna Nagar', workabilityScore: 86, leader: 'Arun' },
  { id: '23', name: 'Les Amis', lat: 13.035, lng: 80.252, area: 'Alwarpet', workabilityScore: 88, leader: 'Leo' },
  { id: '24', name: 'Cafe de Paris', lat: 13.045, lng: 80.251, area: 'Teynampet', workabilityScore: 82, leader: 'Arun' },
  { id: '25', name: 'Coffee Since 1999', lat: 13.058, lng: 80.242, area: 'Nungambakkam', workabilityScore: 84, leader: 'Leo' },
  { id: '26', name: 'Southwest Coffee', lat: 13.039, lng: 80.232, area: 'T. Nagar', workabilityScore: 92 },
  { id: '27', name: 'Coco Jaunt 1728', lat: 13.003, lng: 80.251, area: 'Adyar', workabilityScore: 78 },
  { id: '28', name: 'Ph Cafe', lat: 13.076, lng: 80.259, area: 'Egmore', workabilityScore: 84 },
  { id: '29', name: 'The Mayflower', lat: 13.043, lng: 80.247, area: 'T. Nagar', workabilityScore: 88 },
  { id: '30', name: 'Craveyard Cafe', lat: 13.004, lng: 80.254, area: 'Adyar', workabilityScore: 82 },
  { id: '31', name: 'Sathya Cafe', lat: 13.002, lng: 80.255, area: 'Adyar', workabilityScore: 80 },
  { id: '32', name: 'India Brew House', lat: 13.081, lng: 80.213, area: 'Anna Nagar', workabilityScore: 88 },
  { id: '33', name: 'Takkt Cafe', lat: 13.057, lng: 80.163, area: 'Vanagaram', workabilityScore: 90 },
  { id: '34', name: 'Soroco House', lat: 12.912, lng: 80.228, area: 'OMR', workabilityScore: 84 },
  { id: '35', name: 'Vinyl n Brew', lat: 13.031, lng: 80.253, area: 'Alwarpet', workabilityScore: 86 },
  { id: '36', name: 'The Madras Diner', lat: 13.074, lng: 80.169, area: 'Nolambur', workabilityScore: 82 },
  { id: '37', name: 'Cafe Mannana', lat: 13.086, lng: 80.215, area: 'Anna Nagar', workabilityScore: 84 },
  { id: '38', name: 'Lafayette by Mug Cakes', lat: 13.062, lng: 80.243, area: 'Nungambakkam', workabilityScore: 86 },
  { id: '39', name: "Sandy's Chocolate Lab", lat: 13.061, lng: 80.248, area: 'Nungambakkam', workabilityScore: 86 },
  { id: '40', name: 'Bask Palavakkam', lat: 12.955, lng: 80.254, area: 'ECR', workabilityScore: 90 },
  { id: '41', name: 'Ratio Coffee', lat: 13.036, lng: 80.248, area: 'Alwarpet', workabilityScore: 84 },
  { id: '42', name: 'Coffee Trotter', lat: 13.059, lng: 80.240, area: 'Nungambakkam', workabilityScore: 82 },
  { id: '43', name: 'Ashvita Bistro', lat: 13.038, lng: 80.250, area: 'Alwarpet', workabilityScore: 80 },
  { id: '44', name: 'Tryst Cafe', lat: 12.951, lng: 80.255, area: 'Neelankarai', workabilityScore: 82 },
  { id: '45', name: 'Starbucks', lat: 12.846, lng: 80.226, area: 'Navalur (OMR)', workabilityScore: 84 },
  { id: '46', name: 'Starbucks', lat: 12.991, lng: 80.221, area: 'Velachery', workabilityScore: 86 },
  { id: '47', name: 'Starbucks', lat: 13.068, lng: 80.237, area: 'Harrington Rd', workabilityScore: 88 },
  { id: '48', name: 'CCD (The Square)', lat: 13.061, lng: 80.252, area: 'Nungambakkam', workabilityScore: 80 },
  { id: '49', name: 'Madras Coffee House', lat: 13.040, lng: 80.250, area: 'Multiple', workabilityScore: 82 },
  { id: '50', name: 'Cafe Mercara Express', lat: 13.011, lng: 80.221, area: 'Little Mount', workabilityScore: 92 },
];

/** Default map center (Chennai) and zoom for recenter (R). */
export const CHENNAI_CENTER = { lat: 13.0827, lng: 80.2707 } as const;
export const DEFAULT_ZOOM = 13;
