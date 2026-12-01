export interface Product {
  id: string
  name: string
  category: string
  price: number
  art: string // inner SVG markup, drawn on a 120x100 viewBox
  blurb: string
}

export const categories: string[] = ['All', 'Cycling', 'Running', 'Team sports', 'Racket', 'Outdoor', 'Water']

// hand-drawn illustrations: paths inherit the stroke styles set in ProductArt.vue
// class "fill" marks the pale green accent shapes
export const products: Product[] = [
  {
    id: 'road-bike',
    name: 'Carbon Road Bike',
    category: 'Cycling',
    price: 1299,
    art: '<circle cx="28" cy="68" r="20" /><circle cx="92" cy="68" r="20" /><circle cx="28" cy="68" r="2.5" /><circle cx="92" cy="68" r="2.5" /><path d="M28 68 L52 38 L84 38 L92 68" /><path d="M52 38 L60 68 L28 68" /><path d="M48 34 L58 34" /><path d="M84 38 L88 26 L98 26" /><path class="fill" d="M60 68 L84 38 L88 38 L66 68 Z" />',
    blurb: 'Light frame, quick handling for long weekend rides.',
  },
  {
    id: 'trail-shoes',
    name: 'Trail Running Shoes',
    category: 'Running',
    price: 129,
    art: '<path class="fill" d="M18 60 C 18 40, 38 30, 50 42 L 60 52 C 76 56, 98 56, 102 66 L 102 74 L 18 74 Z" /><path d="M18 74 L102 74 L102 82 Q102 86 98 86 L 22 86 Q 18 86 18 82 Z" /><path d="M30 62 C 50 60, 70 62, 90 66" /><path d="M38 42 L46 48" /><path d="M46 36 L54 44" /><path d="M24 56 C 30 50, 36 48, 42 50" />',
    blurb: 'Grippy lugs and a cushioned midsole for rough ground.',
  },
  {
    id: 'match-ball',
    name: 'Match Football',
    category: 'Team sports',
    price: 34,
    art: '<circle cx="60" cy="50" r="32" /><path class="fill" d="M60 38 L71 46 L67 59 L53 59 L49 46 Z" /><path d="M60 38 L60 22" /><path d="M71 46 L84 40" /><path d="M67 59 L76 70" /><path d="M53 59 L44 70" /><path d="M49 46 L36 40" /><path d="M32 28 C 40 34, 44 40, 49 46" />',
    blurb: 'Hand-stitched panels, true flight in any weather.',
  },
  {
    id: 'pro-basketball',
    name: 'Pro Basketball',
    category: 'Team sports',
    price: 42,
    art: '<circle cx="60" cy="50" r="32" /><path d="M60 18 L60 82" /><path d="M28 50 L92 50" /><path d="M34 26 C 48 40, 48 60, 34 74" /><path d="M86 26 C 72 40, 72 60, 86 74" /><path d="M36 30 L42 36" /><path d="M78 70 L84 64" />',
    blurb: 'Deep channel grip for indoor and outdoor courts.',
  },
  {
    id: 'tennis-balls',
    name: 'Tennis Balls (3-pack)',
    category: 'Racket',
    price: 12,
    art: '<g><circle class="fill" cx="36" cy="60" r="16" /><path d="M27 47 C 35 56, 35 64, 27 73" /><path d="M45 47 C 37 56, 37 64, 45 73" /></g><g><circle class="fill" cx="84" cy="60" r="16" /><path d="M75 47 C 83 56, 83 64, 75 73" /><path d="M93 47 C 85 56, 85 64, 93 73" /></g><g><circle class="fill" cx="60" cy="44" r="16" /><path d="M51 31 C 59 40, 59 48, 51 57" /><path d="M69 31 C 61 40, 61 48, 69 57" /></g>',
    blurb: 'Consistent bounce that holds up through a full set.',
  },
  {
    id: 'bottle',
    name: 'Insulated Water Bottle',
    category: 'Outdoor',
    price: 24,
    art: '<path d="M46 28 L74 28 L74 34 L80 40 L80 90 Q80 94 76 94 L44 94 Q40 94 40 90 L40 40 L46 34 Z" /><rect x="46" y="12" width="28" height="16" rx="3" /><path d="M46 28 L74 28" /><path class="fill" d="M40 56 L80 56 L80 74 L40 74 Z" /><path d="M48 44 L48 52" /><path d="M52 62 L68 62" />',
    blurb: 'Keeps cold for 24 hours. Leak-proof lid.',
  },
  {
    id: 'tent',
    name: 'Trekking Tent, 2 Person',
    category: 'Outdoor',
    price: 259,
    art: '<path d="M74 88 L94 58 L114 88" /><path class="fill" d="M14 86 L60 22 L106 86 Z" /><path d="M60 22 L60 86" /><path d="M44 86 L44 60 Q60 48 76 60 L76 86" /><path d="M60 22 L60 8 L72 12 L60 16" /><path d="M6 90 L114 90" /><path d="M24 70 L32 66" />',
    blurb: 'Three-season shelter that packs down small.',
  },
  {
    id: 'goggles',
    name: 'Swim Goggles',
    category: 'Water',
    price: 21,
    art: '<path d="M24 46 C 10 40, 4 50, 8 60" /><path d="M96 46 C 110 40, 116 50, 112 60" /><ellipse class="fill" cx="42" cy="50" rx="18" ry="14" /><ellipse class="fill" cx="78" cy="50" rx="18" ry="14" /><path d="M60 46 Q 60 40 60 44" /><path d="M36 46 L44 48" /><path d="M10 84 Q 22 76 34 84 T 58 84 T 82 84 T 106 84" />',
    blurb: 'Anti-fog lenses and a comfortable, adjustable seal.',
  },
]
