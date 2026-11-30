export type TransportMode = 'Walk' | 'Cycle' | '2-Wheel' | 'Car' | 'Transit';

export interface RouteFactor {
  label: string;
  metric: string;
  tone: 'safe' | 'caution' | 'indigo';
}

export interface RouteOption {
  id: string;
  tag: string;
  title: string;
  score: number;
  confidence: number;
  etaMins: number;
  distanceKm: number;
  tone: 'safe' | 'caution' | 'danger';
  chips: string[];
  factors: RouteFactor[];
  pathId: 'safe' | 'balanced' | 'shortcut';
}

export interface SafeHaven {
  id: string;
  name: string;
  category: 'Police' | 'Hospital' | 'Pharmacy' | 'Metro';
  distanceKm: number;
  status: string;
  phone: string;
  address: string;
  mapX: number;
  mapY: number;
}

export interface CommunityAlert {
  id: string;
  location: string;
  category: 'Lighting' | 'Harassment' | 'Road' | 'Safe Update';
  issue: string;
  severity: 'High' | 'Medium' | 'Low' | 'Verified';
  timeAgo: string;
  confirmations: number;
  description: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface SavedPlaces {
  home: string;
  work: string;
  campus: string;
}

export interface JourneyItem {
  id: string;
  origin: string;
  destination: string;
  mode: TransportMode;
  score: number;
  date: string;
}

export const BENGALURU_PLACES = [
  'MG Road Metro, Bengaluru',
  'Indiranagar 100ft Road, Bengaluru',
  'Koramangala 4th Block, Bengaluru',
  'Church Street, Bengaluru',
  'CMH Road, Indiranagar',
  'Malleshwaram 8th Cross, Bengaluru',
  'Whitefield ITPL, Bengaluru',
  'Electronic City Phase 1, Bengaluru',
  'Rajaji Nagar, Bengaluru',
  'Banashankari BDA Complex, Bengaluru',
  'Cubbon Park Metro, Bengaluru',
  'Bangalore Palace, Vasanth Nagar',
  'HSR Layout Sector 2, Bengaluru',
  'Jayanagar 4th Block, Bengaluru',
];

export const INITIAL_SAFE_HAVENS: SafeHaven[] = [
  {
    id: 'haven-1',
    name: 'Ulsoor Police Station',
    category: 'Police',
    distanceKm: 0.4,
    status: 'Open 24/7 · Women Help Desk',
    phone: '112',
    address: 'Ulsoor Rd, Halasuru, Bengaluru',
    mapX: 196,
    mapY: 90,
  },
  {
    id: 'haven-2',
    name: 'Manipal Hospital',
    category: 'Hospital',
    distanceKm: 0.8,
    status: '24/7 Emergency ER & Security',
    phone: '+91 80 2502 4444',
    address: 'Old Airport Road, Bengaluru',
    mapX: 266,
    mapY: 64,
  },
  {
    id: 'haven-3',
    name: 'Apollo 24x7 Pharmacy',
    category: 'Pharmacy',
    distanceKm: 0.3,
    status: 'Open Now · Well-lit Main Rd',
    phone: '+91 80 4123 7788',
    address: '100ft Rd, Indiranagar, Bengaluru',
    mapX: 132,
    mapY: 118,
  },
  {
    id: 'haven-4',
    name: 'Indiranagar Metro Station',
    category: 'Metro',
    distanceKm: 0.5,
    status: 'CCTV Monitored · Security Guard',
    phone: '1800 425 12345',
    address: 'CMH Road, Indiranagar, Bengaluru',
    mapX: 298,
    mapY: 48,
  },
];

export const INITIAL_ALERTS: CommunityAlert[] = [
  {
    id: 'al-1',
    location: 'MG Road — Church St Turn',
    category: 'Lighting',
    issue: 'Broken Streetlights',
    severity: 'High',
    timeAgo: '12 mins ago',
    confirmations: 4,
    description: 'Three consecutive street lamps out near the alley entrance after 8 PM.',
  },
  {
    id: 'al-2',
    location: 'Indiranagar 12th Main',
    category: 'Harassment',
    issue: 'Suspicious Activity',
    severity: 'Medium',
    timeAgo: '38 mins ago',
    confirmations: 3,
    description: 'Group loitering near closed shops; better to stay on 100ft Main Road.',
  },
  {
    id: 'al-3',
    location: 'CMH Road Metro Exit',
    category: 'Safe Update',
    issue: 'Well-Lit Patrol Spotted',
    severity: 'Verified',
    timeAgo: '1 hr ago',
    confirmations: 7,
    description: 'Hoysala patrol vehicle stationed outside Gate B with bright lighting.',
  },
  {
    id: 'al-4',
    location: 'Koramangala 4th Block',
    category: 'Road',
    issue: 'Waterlogged Walkway',
    severity: 'Low',
    timeAgo: '2 hrs ago',
    confirmations: 2,
    description: 'Sidewalk flooded near bus stop, forcing pedestrians onto main road.',
  },
];

export const INITIAL_CONTACTS: EmergencyContact[] = [
  { id: 'c-1', name: 'Mom', relation: 'Primary Guardian', phone: '+91 98450 11223' },
  { id: 'c-2', name: 'Priya Nair', relation: 'Trusted Friend', phone: '+91 99001 44556' },
  { id: 'c-3', name: 'Bengaluru Police Helpline', relation: 'Emergency 24/7', phone: '112' },
];

export const INITIAL_SAVED_PLACES: SavedPlaces = {
  home: 'Indiranagar 100ft Road, Bengaluru',
  work: 'MG Road Metro, Bengaluru',
  campus: 'Koramangala 4th Block, Bengaluru',
};

export const INITIAL_JOURNEYS: JourneyItem[] = [
  {
    id: 'j-1',
    origin: 'MG Road Metro',
    destination: 'Indiranagar 100ft Rd',
    mode: 'Walk',
    score: 92,
    date: 'Today · 8:15 PM',
  },
  {
    id: 'j-2',
    origin: 'Koramangala 4th Block',
    destination: 'HSR Layout Sector 2',
    mode: 'Car',
    score: 88,
    date: 'Yesterday · 9:40 PM',
  },
];

const MODE_SPEED_MULTIPLIER: Record<TransportMode, number> = {
  Walk: 1.0,
  Cycle: 0.48,
  '2-Wheel': 0.34,
  Car: 0.42,
  Transit: 0.56,
};

export function generateRoutes(mode: TransportMode, destination: string): RouteOption[] {
  const mult = MODE_SPEED_MULTIPLIER[mode];
  const distSeed = Math.max(1.4, ((destination.length % 6) + 1.5));
  const safeDist = Number((distSeed * 1.12).toFixed(1));
  const balDist = Number((distSeed * 1.0).toFixed(1));
  const fastDist = Number((distSeed * 0.86).toFixed(1));

  const isMotorized = mode === 'Car' || mode === '2-Wheel';
  const safeScore = isMotorized ? 94 : 92;
  const balScore = isMotorized ? 82 : 78;
  const fastScore = isMotorized ? 64 : 51;

  return [
    {
      id: 'route-safe',
      tag: 'RECOMMENDED SAFE',
      title: isMotorized ? 'Well-Lit Main Arterial' : 'Well-Lit Main Corridor',
      score: safeScore,
      confidence: 94,
      etaMins: Math.max(4, Math.round(safeDist * 12 * mult)),
      distanceKm: safeDist,
      tone: 'safe',
      chips: isMotorized
        ? ['Main Highway', 'CCTV Corridor', '2 Safe Havens']
        : ['98% Streetlit', 'High Crowd', '2 Safe Havens'],
      factors: [
        { label: 'Well-lit main streets (98% coverage)', metric: '96/100', tone: 'safe' },
        { label: 'Active shops & high pedestrian flow', metric: '91/100', tone: 'safe' },
        { label: 'Ulsoor Police Station & Hospital nearby', metric: '95/100', tone: 'indigo' },
        { label: 'Zero active hazard reports last 24h', metric: 'Clear', tone: 'safe' },
      ],
      pathId: 'safe',
    },
    {
      id: 'route-balanced',
      tag: 'BALANCED ROUTE',
      title: 'CMH Road Balanced',
      score: balScore,
      confidence: 87,
      etaMins: Math.max(3, Math.round(balDist * 11 * mult)),
      distanceKm: balDist,
      tone: 'caution',
      chips: ['Moderate Lighting', '1 Community Alert'],
      factors: [
        { label: 'Moderate street lighting (74% lit)', metric: '74/100', tone: 'caution' },
        { label: 'Steady commercial activity', metric: '81/100', tone: 'safe' },
        { label: '1 Safe Haven within 500m', metric: '84/100', tone: 'indigo' },
        { label: '1 recent community alert nearby', metric: 'Watch', tone: 'caution' },
      ],
      pathId: 'balanced',
    },
    {
      id: 'route-shortcut',
      tag: 'CAUTION ADVISED',
      title: 'Inner Lane Shortcut',
      score: fastScore,
      confidence: 82,
      etaMins: Math.max(2, Math.round(fastDist * 10 * mult)),
      distanceKm: fastDist,
      tone: 'danger',
      chips: ['Dim Streetlights', 'Low Footfall'],
      factors: [
        { label: 'Broken streetlights reported on 2 blocks', metric: '42/100', tone: 'caution' },
        { label: 'Low evening pedestrian density', metric: '48/100', tone: 'caution' },
        { label: 'Limited 24/7 Safe Havens nearby', metric: '58/100', tone: 'indigo' },
        { label: '2 active community hazards logged', metric: 'Avoid', tone: 'caution' },
      ],
      pathId: 'shortcut',
    },
  ];
}
