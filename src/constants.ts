export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  condition: 'New' | 'Foreign Used' | 'Nigerian Used';
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid';
  mileage: number;
  engine: string;
  images: string[];
  featured: boolean;
  description: string;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  rating: number;
}

export const CAR_BRANDS = ['Toyota', 'Honda', 'Lexus', 'Nissan', 'Mercedes-Benz', 'Ford', 'Hyundai', 'Kia'];
export const CONDITIONS = ['New', 'Foreign Used', 'Nigerian Used'];
export const TRANSMISSIONS = ['Automatic', 'Manual'];

export const SAMPLE_CARS: Car[] = [
  {
    id: '1',
    brand: 'Toyota',
    model: 'Camry',
    year: 2015,
    price: 8500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 85000,
    engine: '2.5L 4-Cylinder',
    images: [
      'https://picsum.photos/seed/camry1/800/600',
      'https://picsum.photos/seed/camry2/800/600',
      'https://picsum.photos/seed/camry3/800/600'
    ],
    featured: true,
    description: 'Clean foreign used Toyota Camry. Cold AC, smooth gear selection, and great fuel economy. Buy and drive.',
    location: 'Lagos, Nigeria'
  },
  {
    id: '2',
    brand: 'Lexus',
    model: 'ES 350',
    year: 2010,
    price: 6200000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 120000,
    engine: '3.5L V6',
    images: [
      'https://picsum.photos/seed/lexus1/800/600',
      'https://picsum.photos/seed/lexus2/800/600'
    ],
    featured: true,
    description: 'Luxury at its best. Well maintained Lexus ES 350. Full option with leather seats and sunroof.',
    location: 'Abuja, Nigeria'
  },
  {
    id: '3',
    brand: 'Honda',
    model: 'Accord',
    year: 2014,
    price: 5800000,
    condition: 'Nigerian Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 95000,
    engine: '2.4L 4-Cylinder',
    images: [
      'https://picsum.photos/seed/honda1/800/600',
      'https://picsum.photos/seed/honda2/800/600'
    ],
    featured: true,
    description: 'Sharp Nigerian used Honda Accord. Engine and gear in perfect condition. AC is chilling.',
    location: 'Port Harcourt, Nigeria'
  },
  {
    id: '4',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2018,
    price: 12500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 45000,
    engine: '1.8L 4-Cylinder',
    images: [
      'https://picsum.photos/seed/corolla1/800/600',
      'https://picsum.photos/seed/corolla2/800/600'
    ],
    featured: false,
    description: 'Almost new foreign used Toyota Corolla. Extremely fuel efficient and reliable.',
    location: 'Lagos, Nigeria'
  },
  {
    id: '5',
    brand: 'Nissan',
    model: 'Altima',
    year: 2016,
    price: 7200000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 78000,
    engine: '2.5L 4-Cylinder',
    images: [
      'https://picsum.photos/seed/nissan1/800/600',
      'https://picsum.photos/seed/nissan2/800/600'
    ],
    featured: false,
    description: 'Clean Nissan Altima. Very comfortable ride with modern features.',
    location: 'Ibadan, Nigeria'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Chidi Okoro',
    location: 'Lagos',
    comment: 'I got my Toyota Camry from NaijaDrive and the process was so smooth. The car is in perfect condition!',
    rating: 5
  },
  {
    id: '2',
    name: 'Amina Yusuf',
    location: 'Abuja',
    comment: 'Best prices I found online. The WhatsApp support was very helpful in answering all my questions.',
    rating: 5
  },
  {
    id: '3',
    name: 'Segun Adebayo',
    location: 'Ibadan',
    comment: 'Verified dealers indeed. I was skeptical at first but the inspection proved they are honest people.',
    rating: 4
  }
];
