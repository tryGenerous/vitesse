export type Category = 'Ball Sports' | 'Running' | 'Fitness' | 'Outdoor'
export type Doodle = 'ball' | 'shoe' | 'racket' | 'dumbbell' | 'bottle' | 'mat' | 'helmet' | 'bike'

export interface Product {
  id: number
  name: string
  category: Category
  price: number
  doodle: Doodle
  blurb: string
}

export const categories: Category[] = ['Ball Sports', 'Running', 'Fitness', 'Outdoor']

export const products: Product[] = [
  { id: 1, name: 'Pro Match Football', category: 'Ball Sports', price: 34.9, doodle: 'ball', blurb: 'Thermo-bonded panels, true flight.' },
  { id: 2, name: 'Carbon Tennis Racket', category: 'Ball Sports', price: 129, doodle: 'racket', blurb: 'Light, stiff and very forgiving.' },
  { id: 3, name: 'Trail Runner Shoes', category: 'Running', price: 89.5, doodle: 'shoe', blurb: 'Grippy sole for muddy mornings.' },
  { id: 4, name: 'Featherlight Racers', category: 'Running', price: 109, doodle: 'shoe', blurb: 'Race-day speed, barely there.' },
  { id: 5, name: 'Hex Dumbbell 10 kg', category: 'Fitness', price: 42, doodle: 'dumbbell', blurb: 'Rubber coated, never rolls away.' },
  { id: 6, name: 'Cozy Yoga Mat', category: 'Fitness', price: 28, doodle: 'mat', blurb: '6 mm cushion, non-slip grip.' },
  { id: 7, name: 'Steel Water Bottle', category: 'Outdoor', price: 19.5, doodle: 'bottle', blurb: 'Cold for 24 h, hot for 12 h.' },
  { id: 8, name: 'Trekking Helmet', category: 'Outdoor', price: 64, doodle: 'helmet', blurb: 'Vented, tough and adjustable.' },
  { id: 9, name: 'Gravel Bike Alpha', category: 'Outdoor', price: 849, doodle: 'bike', blurb: 'Alloy frame, ready for any road.' },
  { id: 10, name: 'Street Basketball', category: 'Ball Sports', price: 27.5, doodle: 'ball', blurb: 'Deep channels, indoor and outdoor.' },
]
