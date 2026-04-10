/* ─── Types ───────────────────────────────────────────────── */
export interface BudgetItem {
  name: string
  price: number
  active: boolean
}

export interface BudgetCategory {
  name: string
  subtitle: string
  color: string
  items: BudgetItem[]
}

export interface RegistryItem {
  id: string
  name: string
  targetAmount: number
  description: string
  emoji: string
  url: string        // link to preferred product/shop
  pledged: boolean
}

export type PlanType = 'white' | 'tct' | 'tt'
export type GuestCount = 100 | 150 | 200 | 250 | 300

/* ─── Fixed base items (don't scale with guest count) ─────── */
const BASE_RINGS: BudgetItem[] = [
  { name: 'Wedding Rings', price: 200000, active: true },
  { name: "Bride's Engagement Dress (material & sewing)", price: 100000, active: true },
  { name: "Groom's Engagement Agbada (material & sewing)", price: 110000, active: true },
  { name: "Groom Parent Attire", price: 80000, active: true },
  { name: "Bride Parent Attire", price: 80000, active: true },
  { name: "Bride Full Look (shoes, bag, makeup, hair)", price: 200000, active: true },
  { name: "Groom Full Look (shoes & styling)", price: 100000, active: true },
]

const BASE_MEDIA: BudgetItem[] = [
  { name: 'Photography', price: 600000, active: true },
  { name: 'Videography (full coverage + content)', price: 300000, active: true },
  { name: 'Invitation Designs, Backdrops & Access Cards', price: 50000, active: true },
  { name: 'Alaga (Master of Ceremony)', price: 100000, active: true },
  { name: 'DJ, Sound System & Microphone', price: 500000, active: true },
]

const BASE_ACCOM: BudgetItem[] = [
  { name: "Bride's Accommodation", price: 200000, active: true },
  { name: "Groom's Accommodation", price: 200000, active: true },
  { name: "Groom's Parents Accommodation", price: 300000, active: true },
  { name: 'Couples Logistics', price: 150000, active: true },
  { name: "Bride's Family Logistics", price: 150000, active: true },
  { name: "Groom's Family Logistics", price: 150000, active: true },
]

/* ─── Guest-scaled items ──────────────────────────────────── */
const HALL: Record<GuestCount, BudgetItem[]> = {
  100: [
    { name: 'Hall, Tables & Chairs (100 guests)', price: 300000, active: true },
    { name: 'Decoration & Lighting', price: 500000, active: true },
    { name: 'Security', price: 80000, active: true },
  ],
  150: [
    { name: 'Hall, Tables & Chairs (150 guests)', price: 400000, active: true },
    { name: 'Decoration & Lighting', price: 650000, active: true },
    { name: 'Security', price: 90000, active: true },
  ],
  200: [
    { name: 'Hall, Tables & Chairs (200 guests)', price: 500000, active: true },
    { name: 'Decoration & Lighting', price: 800000, active: true },
    { name: 'Security', price: 100000, active: true },
  ],
  250: [
    { name: 'Hall, Tables & Chairs (250 guests)', price: 650000, active: true },
    { name: 'Decoration & Lighting', price: 1000000, active: true },
    { name: 'Security', price: 130000, active: true },
  ],
  300: [
    { name: 'Hall, Tables & Chairs (300 guests)', price: 800000, active: true },
    { name: 'Decoration & Lighting', price: 1200000, active: true },
    { name: 'Security', price: 150000, active: true },
  ],
}

const FOOD: Record<GuestCount, BudgetItem[]> = {
  100: [
    { name: 'Wedding Cake', price: 120000, active: true },
    { name: 'Main Dish (Rice, sides & 2 proteins)', price: 780000, active: true },
    { name: 'Swallow (Amala, Pounded Yam + protein)', price: 260000, active: true },
    { name: 'Small Chops', price: 110000, active: true },
    { name: 'Water', price: 55000, active: true },
    { name: 'Chapman', price: 28000, active: true },
    { name: 'Carbonated Drinks', price: 82000, active: true },
    { name: 'Pack of Juices', price: 68000, active: true },
    { name: 'Wine', price: 55000, active: true },
  ],
  150: [
    { name: 'Wedding Cake', price: 135000, active: true },
    { name: 'Main Dish (Rice, sides & 2 proteins)', price: 1150000, active: true },
    { name: 'Swallow (Amala, Pounded Yam + protein)', price: 380000, active: true },
    { name: 'Small Chops', price: 155000, active: true },
    { name: 'Water', price: 78000, active: true },
    { name: 'Chapman', price: 40000, active: true },
    { name: 'Carbonated Drinks', price: 115000, active: true },
    { name: 'Pack of Juices', price: 95000, active: true },
    { name: 'Wine', price: 78000, active: true },
  ],
  200: [
    { name: 'Wedding Cake', price: 150000, active: true },
    { name: 'Main Dish (Rice, sides & 2 proteins)', price: 1500000, active: true },
    { name: 'Swallow (Amala, Pounded Yam elewe + protein)', price: 500000, active: true },
    { name: 'Small Chops', price: 200000, active: true },
    { name: 'Water', price: 100000, active: true },
    { name: 'Chapman', price: 50000, active: true },
    { name: 'Carbonated Drinks (Malt, Coke, Fanta)', price: 150000, active: true },
    { name: 'Pack of Juices', price: 125000, active: true },
    { name: 'Wine', price: 100000, active: true },
  ],
  250: [
    { name: 'Wedding Cake', price: 165000, active: true },
    { name: 'Main Dish (Rice, sides & 2 proteins)', price: 1850000, active: true },
    { name: 'Swallow (Amala, Pounded Yam + protein)', price: 620000, active: true },
    { name: 'Small Chops', price: 248000, active: true },
    { name: 'Water', price: 124000, active: true },
    { name: 'Chapman', price: 62000, active: true },
    { name: 'Carbonated Drinks', price: 186000, active: true },
    { name: 'Pack of Juices', price: 155000, active: true },
    { name: 'Wine', price: 124000, active: true },
  ],
  300: [
    { name: 'Wedding Cake', price: 180000, active: true },
    { name: 'Main Dish (Rice, sides & 2 proteins)', price: 2200000, active: true },
    { name: 'Swallow (Amala, Pounded Yam + protein)', price: 740000, active: true },
    { name: 'Small Chops', price: 295000, active: true },
    { name: 'Water', price: 148000, active: true },
    { name: 'Chapman', price: 74000, active: true },
    { name: 'Carbonated Drinks', price: 222000, active: true },
    { name: 'Pack of Juices', price: 185000, active: true },
    { name: 'Wine', price: 148000, active: true },
  ],
}

/* ─── Category colour map ─────────────────────────────────── */
const CAT_COLORS = {
  rings: '#D4A843',
  hall:  '#8B5CF6',
  media: '#F97316',
  food:  '#22C55E',
  accom: '#3B82F6',
  trad:  '#D4A843',
  court: '#60A5FA',
  church:'#34D399',
}

/* ─── Build white-wedding categories for a given guest count ─ */
export function buildWhiteCategories(g: GuestCount): BudgetCategory[] {
  return [
    {
      name: 'Rings & Clothes',
      subtitle: 'Couple + both families',
      color: CAT_COLORS.rings,
      items: BASE_RINGS.map(i => ({ ...i })),
    },
    {
      name: 'Hall & Event Space',
      subtitle: 'Venue, decor & security',
      color: CAT_COLORS.hall,
      items: HALL[g].map(i => ({ ...i })),
    },
    {
      name: 'Media, Photography & Entertainment',
      subtitle: 'Coverage, DJ & Alaga',
      color: CAT_COLORS.media,
      items: BASE_MEDIA.map(i => ({ ...i })),
    },
    {
      name: 'Food & Drinks',
      subtitle: 'Full catering for all guests',
      color: CAT_COLORS.food,
      items: FOOD[g].map(i => ({ ...i })),
    },
    {
      name: 'Accommodation & Logistics',
      subtitle: 'Travel & stay for families',
      color: CAT_COLORS.accom,
      items: BASE_ACCOM.map(i => ({ ...i })),
    },
  ]
}

/* ─── Traditional + Court + Thanksgiving categories ──────── */
export const TCT_CATEGORIES: BudgetCategory[] = [
  {
    name: 'Traditional Ceremony',
    subtitle: 'Full traditional introduction & marriage',
    color: CAT_COLORS.trad,
    items: [
      { name: 'Engagement List Items (kola, schnapps, palm wine, drinks)', price: 200000, active: true },
      { name: 'Bride Price / Dowry', price: 300000, active: true },
      { name: "Couple's Traditional Attire (aso-oke / ankara)", price: 250000, active: true },
      { name: "Parents' Traditional Attire (both families)", price: 160000, active: true },
      { name: 'Traditional Venue (canopy, tent & chairs)', price: 350000, active: true },
      { name: 'Traditional Decoration', price: 250000, active: true },
      { name: 'Traditional Food & Drinks', price: 900000, active: true },
      { name: 'Live Band / DJ', price: 350000, active: true },
      { name: 'Aso-Ebi Fabric for Close Family', price: 300000, active: true },
      { name: 'Photography & Videography', price: 400000, active: true },
    ],
  },
  {
    name: 'Court / Registry Wedding',
    subtitle: 'Legal marriage registration',
    color: CAT_COLORS.court,
    items: [
      { name: 'Court Filing Fees & Documentation', price: 80000, active: true },
      { name: 'Witness Gifts', price: 50000, active: true },
      { name: 'Court Outfit (couple)', price: 100000, active: true },
      { name: 'Intimate Gathering After Court', price: 150000, active: true },
    ],
  },
  {
    name: 'Church Thanksgiving',
    subtitle: 'Service & small reception',
    color: CAT_COLORS.church,
    items: [
      { name: 'Church Offering / Thanksgiving Gift', price: 100000, active: true },
      { name: 'Church Decoration', price: 100000, active: true },
      { name: 'Thanksgiving Reception (~100 guests)', price: 600000, active: true },
    ],
  },
]

/* ─── Traditional + Thanksgiving Only categories ─────────── */
export const TT_CATEGORIES: BudgetCategory[] = [
  {
    name: 'Traditional Ceremony',
    subtitle: 'Full traditional introduction & marriage',
    color: CAT_COLORS.trad,
    items: [
      { name: 'Engagement List Items', price: 200000, active: true },
      { name: 'Bride Price / Dowry', price: 300000, active: true },
      { name: "Couple's Traditional Attire", price: 250000, active: true },
      { name: "Parents' Traditional Attire", price: 160000, active: true },
      { name: 'Traditional Venue', price: 350000, active: true },
      { name: 'Traditional Decoration', price: 250000, active: true },
      { name: 'Traditional Food & Drinks', price: 900000, active: true },
      { name: 'Live Band / DJ', price: 350000, active: true },
      { name: 'Aso-Ebi for Close Family', price: 300000, active: true },
      { name: 'Photography & Videography', price: 400000, active: true },
    ],
  },
  {
    name: 'Church Thanksgiving',
    subtitle: 'Service & small reception',
    color: CAT_COLORS.church,
    items: [
      { name: 'Church Offering / Thanksgiving Gift', price: 100000, active: true },
      { name: 'Church Decoration', price: 100000, active: true },
      { name: 'Thanksgiving Reception (~100 guests)', price: 600000, active: true },
    ],
  },
]

/* ─── Compare table data ──────────────────────────────────── */
export const COMPARE_ROWS = [
  { label: '💍 White Wedding — 100 Guests', total: 6158000, perHead: 61580, vs: '-21%', highlight: false },
  { label: '💍 White Wedding — 150 Guests', total: 7036000, perHead: 46907, vs: '-10%', highlight: false },
  { label: '💍 White Wedding — 200 Guests ★', total: 7845000, perHead: 39225, vs: 'Base', highlight: true },
  { label: '💍 White Wedding — 250 Guests', total: 8954000, perHead: 35816, vs: '+14%', highlight: false },
  { label: '💍 White Wedding — 300 Guests', total: 10192000, perHead: 33973, vs: '+30%', highlight: false },
  { label: '🤝 Trad + Court + Thanksgiving', total: 4240000, perHead: 42400, vs: '-46%', highlight: false, chip: true },
  { label: '🌿 Trad + Thanksgiving Only', total: 3960000, perHead: 39600, vs: '-50%', highlight: false, chip: true },
]

/* ─── Helper ──────────────────────────────────────────────── */
export function formatNaira(n: number): string {
  return '₦' + Math.round(n).toLocaleString('en-NG')
}

export function sumActive(items: BudgetItem[]): number {
  return items.reduce((acc, item) => acc + (item.active ? item.price : 0), 0)
}
