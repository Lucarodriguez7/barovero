export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  km: number;
  engine: string;
  transmission: string;
  fuel: string;
  type: 'Hatchback' | 'Sedan' | 'Pickup' | 'SUV';
  image: string;
  gallery: string[];
  featured: boolean;
}

export type CarType = 'Hatchback' | 'Sedan' | 'Pickup' | 'SUV';
