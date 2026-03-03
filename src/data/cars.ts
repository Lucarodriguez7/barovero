import type { Car } from '../types';
export const cars: Car[] = [
  {
    id: '1',
    brand: 'Volkswagen',
    model: 'Fox',
    year: 2010,
    price: 13000, // puedes completar el precio si lo tienes
    km: 156000,
    engine: 'No especificado',
    transmission: 'Manual',
    fuel: 'No especificado',
    type: 'Hatchback',
    image: 'https://imgur.com/9dUeAo8.jpg',
    gallery: [
      'https://imgur.com/9dUeAo8.jpg',
      'https://imgur.com/sEEWx6P.jpg',
      'https://imgur.com/tRmnl5Y.jpg',
      'https://imgur.com/hWD4u67.jpg'
    ],
    featured: true
  },
  {
    id: '2',
    brand: 'Citroën',
    model: 'Berlingo Multispace HDi XTR',
    year: 2016,
    price: 10800, // puedes completar el precio si lo tienes
    km: 160000,
    engine: 'HDi',
    transmission: 'Manual',
    fuel: 'Diesel',
    type: 'SUV',
    image: 'https://imgur.com/b5tvzjI.jpg',
    gallery: [
      'https://imgur.com/b5tvzjI.jpg',
      'https://imgur.com/0JNxHbP.jpg',
      'https://imgur.com/WzZn5c1.jpg',
      'https://imgur.com/4kqDhvl.jpg'
    ],
    featured: true
  },
  {
    id: '3',
    brand: 'Ford',
    model: 'Ranger XLT',
    year: 2023,
    price: 32000, // puedes completar el precio
    km: 61000,
    engine: 'No especificado',
    transmission: 'Automática',
    fuel: 'No especificado',
    type: 'Pickup',
    image: 'https://imgur.com/104sQDp.jpg',
    gallery: [
      'https://imgur.com/104sQDp.jpg',
      'https://imgur.com/209rTQC.jpg',
      'https://imgur.com/Utn9Soz.jpg',
      'https://imgur.com/qQ53ng5.jpg',
    ],
    featured: true
  },
  {
    id: '4',
    brand: 'Chevrolet',
    model: 'Cruze Premier',
    year: 2022,
    price: 22000,
    km: 15000,
    engine: '1.4 Turbo',
    transmission: 'Automática',
    fuel: 'Nafta',
    type: 'Sedan',
    image: 'https://i/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: false
  },
  {
    id: '5',
    brand: 'Jeep',
    model: 'Compass Limited',
    year: 2023,
    price: 35000,
    km: 5000,
    engine: '1.3 Turbo',
    transmission: 'Automática',
    fuel: 'Nafta',
    type: 'SUV',
    image: 'https://imagesplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.ash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: false
  },
  {
    id: '6',
    brand: 'Peugeot',
    model: '208 GT',
    year: 2022,
    price: 18500,
    km: 12000,
    engine: '1.2 PureTech',
    transmission: 'Manual',
    fuel: 'Nafta',
    type: 'Hatchback',
    image: 'https://images.uns.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://imageslash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: false
  }
];
