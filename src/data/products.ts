export interface Product {
  id: string
  name: string
  category: string
  price: number
  blurb: string
  /** SVG path data for the hand-drawn doodle (32 x 32 grid) */
  icon: string
  /** resting tilt of the card, in degrees */
  tilt: number
}

export const products: Product[] = [
  {
    id: 'football',
    name: 'Match Football',
    category: 'Team',
    price: 24,
    blurb: 'Hand-stitched, FIFA-style panels. True flight, every kick.',
    icon: 'M16 3 A13 13 0 1 0 16 29 A13 13 0 1 0 16 3 M16 11 L21 14.5 L19 20.5 L13 20.5 L11 14.5 Z M16 3 L16 11 M21 14.5 L28 12 M19 20.5 L22 27 M13 20.5 L10 27 M11 14.5 L4 12',
    tilt: -2,
  },
  {
    id: 'dumbbells',
    name: 'Adjustable Dumbbells',
    category: 'Fitness',
    price: 89,
    blurb: 'Pair of 5–25 kg dial-in weights. Swap a rack for a corner.',
    icon: 'M4 12 L4 20 M8 9 L8 23 M24 9 L24 23 M28 12 L28 20 M8 16 L24 16',
    tilt: 1.5,
  },
  {
    id: 'road-bike',
    name: 'Road Bicycle',
    category: 'Cycling',
    price: 649,
    blurb: 'Aluminium frame, 18-speed drivetrain, ready for the long climb.',
    icon: 'M4 22 A6 6 0 1 0 16 22 A6 6 0 1 0 4 22 M16 22 A6 6 0 1 0 28 22 A6 6 0 1 0 16 22 M10 22 L15 12 L22 22 M15 12 L13 12 M22 22 L26 12 M24 12 L27 12',
    tilt: -1,
  },
  {
    id: 'trail-shoes',
    name: 'Trail Running Shoes',
    category: 'Running',
    price: 119,
    blurb: 'Grippy lugs for mud and rock, light enough to forget you wear them.',
    icon: 'M4 20 C8 18 10 14 14 14 L16 18 C20 18 24 16 28 18 L28 24 L4 24 Z M4 24 L28 24 M8 20 L10 21 M14 21 L16 22',
    tilt: 2,
  },
  {
    id: 'racket',
    name: 'Tennis Racket Pro',
    category: 'Racquet',
    price: 159,
    blurb: 'Stiff frame, open string pattern, a crisp feel on every groundstroke.',
    icon: 'M13 3 A7 9 0 1 0 13.01 3 M13 21 L22 30 M20 23 L24 27 M9 9 L17 9 M9 12 L17 12 M13 6 L13 18 M10 6 L10 18 M16 6 L16 18',
    tilt: -2.5,
  },
  {
    id: 'yoga-mat',
    name: 'Rolled Yoga Mat',
    category: 'Fitness',
    price: 42,
    blurb: '6 mm of cushioned grip. Rolls up small enough for a tote bag.',
    icon: 'M6 8 C4 12 4 20 6 24 M6 8 L26 8 C28 12 28 20 26 24 L6 24 M6 8 C8 12 8 20 6 24 M10 14 L22 14',
    tilt: 1.5,
  },
  {
    id: 'bottle',
    name: 'Insulated Bottle',
    category: 'Outdoor',
    price: 28,
    blurb: '750 ml, keeps water cold for a day on the trail. No leaks, promise.',
    icon: 'M12 4 L20 4 L20 8 C23 9 23 11 23 13 L23 27 C23 29 21 30 16 30 C11 30 9 29 9 27 L9 13 C9 11 9 9 12 8 Z M9 16 L23 16',
    tilt: -1.5,
  },
  {
    id: 'daypack',
    name: 'Day Pack 25 L',
    category: 'Outdoor',
    price: 74,
    blurb: 'Padded straps, a laptop sleeve and a hip pocket for snacks.',
    icon: 'M10 10 C10 4 22 4 22 10 M8 12 L24 12 L24 28 L8 28 Z M12 16 L20 16 L20 22 L12 22 Z M8 18 L5 18 M24 18 L27 18',
    tilt: 2,
  },
]

export function productById(id: string) {
  return products.find(p => p.id === id)
}

export const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]
