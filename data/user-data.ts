export interface UserMetrics {
  id: string;
  name: string;
  avatar: string;
  revenue: number;
  revenueStr: string; // Formatted string for display
  leads: number;
  kpi: number;
  winRate: number; // Percentage as number (0-100)
  platformData: {
    dribbble: { value: number; percent: number };
    instagram: { value: number; percent: number };
    google: { value: number; percent: number };
    other: { value: number; percent: number };
  };
  salesTimeline: { name: string; value: number }[];
  badges: string[]; // e.g. ["Top sales", "Sales streak"]
  leadTag: string; // The small number/tag next to leads
  wlTag: string; // The small number/tag next to Win/Loss
}

export const MOCK_USERS: UserMetrics[] = [
  {
    id: 'u1',
    name: 'Armin A.',
    avatar: 'https://picsum.photos/32/32?random=2',
    revenue: 209633,
    revenueStr: '$209,633',
    leads: 118,
    kpi: 0.84,
    winRate: 31,
    leadTag: '41',
    wlTag: '12',
    badges: ['Consistent'],
    platformData: {
      dribbble: { value: 90000, percent: 43 },
      instagram: { value: 60000, percent: 29 },
      google: { value: 40000, percent: 19 },
      other: { value: 19633, percent: 9 },
    },
    salesTimeline: [
      { name: 'W1', value: 30 }, { name: 'W3', value: 45 }, { name: 'W5', value: 35 }, 
      { name: 'W7', value: 50 }, { name: 'W9', value: 40 }, { name: 'W11', value: 60 }
    ]
  },
  {
    id: 'u2',
    name: 'Mikasa A.',
    avatar: 'https://picsum.photos/32/32?random=3',
    revenue: 156841,
    revenueStr: '$156,841',
    leads: 103,
    kpi: 0.89,
    winRate: 39,
    leadTag: '54',
    wlTag: '21',
    badges: ['Top sales 💪', 'Sales streak 🔥', 'Top review 👍'],
    platformData: {
      dribbble: { value: 71048, percent: 45.3 },
      instagram: { value: 44072, percent: 28.1 },
      google: { value: 22114, percent: 14.1 },
      other: { value: 11135, percent: 7.1 },
    },
    salesTimeline: [
      { name: 'W1', value: 20 }, { name: 'W3', value: 50 }, { name: 'W5', value: 80 }, 
      { name: 'W7', value: 60 }, { name: 'W9', value: 90 }, { name: 'W11', value: 75 }
    ]
  },
  {
    id: 'u3',
    name: 'Eren Y.',
    avatar: 'https://picsum.photos/32/32?random=6',
    revenue: 117115,
    revenueStr: '$117,115',
    leads: 84,
    kpi: 0.79,
    winRate: 32,
    leadTag: '22',
    wlTag: '7',
    badges: ['Rookie'],
    platformData: {
      dribbble: { value: 30000, percent: 25 },
      instagram: { value: 40000, percent: 34 },
      google: { value: 30000, percent: 25 },
      other: { value: 17115, percent: 16 },
    },
    salesTimeline: [
      { name: 'W1', value: 40 }, { name: 'W3', value: 35 }, { name: 'W5', value: 45 }, 
      { name: 'W7', value: 40 }, { name: 'W9', value: 50 }, { name: 'W11', value: 55 }
    ]
  }
];

export const DEFAULT_METRICS: UserMetrics = {
  id: 'aggregate',
  name: 'Aggregate',
  avatar: '',
  revenue: 528976.82,
  revenueStr: '$528,976.82', // Total of all
  leads: 305,
  kpi: 0.84, // Avg
  winRate: 34, // Avg
  leadTag: '',
  wlTag: '',
  badges: [],
  platformData: {
    dribbble: { value: 227459, percent: 43 },
    instagram: { value: 142823, percent: 27 },
    google: { value: 37028, percent: 7 }, // Mismatch in original mock but keeping consistent
    other: { value: 89935, percent: 11 }, // Behance in orig, mapped to Other/Google logic
  },
  salesTimeline: [
    { name: 'W 1', value: 20 },
    { name: 'W 2', value: 25 },
    { name: 'W 3', value: 40 },
    { name: 'W 4', value: 35 },
    { name: 'W 5', value: 50 },
    { name: 'W 6', value: 45 },
    { name: 'W 7', value: 30 },
    { name: 'W 8', value: 35 },
    { name: 'W 9', value: 55 },
    { name: 'W 10', value: 50 },
    { name: 'W 11', value: 65 },
  ]
};
