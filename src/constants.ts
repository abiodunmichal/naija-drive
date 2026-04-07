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
  videoUrl?: string;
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

export const CAR_BRANDS = ['Toyota'];
export const CONDITIONS = ['New', 'Foreign Used', 'Nigerian Used'];
export const TRANSMISSIONS = ['Automatic', 'Manual'];

export const SAMPLE_CARS: Car[] = [
  {
    id: '1',
    brand: 'Toyota',
    model: 'Camry (Muscle)',
    year: 2015,
    price: 8500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 85000,
    engine: '2.5L 4-Cylinder',
    images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: true,
    description: 'Extremely clean 2015 Toyota Camry. Popular "Muscle" model. Full option with leather seats.',
    location: 'Lagos'
  },
  {
    id: '2',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2018,
    price: 12500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 42000,
    engine: '1.8L 4-Cylinder',
    images: ['https://images.unsplash.com/photo-1593714604578-d9e41b00c6c6?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/494252666.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: true,
    description: 'Super sharp 2018 Toyota Corolla. Low mileage, fuel efficient.',
    location: 'Abuja'
  },
  {
    id: '3',
    brand: 'Toyota',
    model: 'Highlander',
    year: 2012,
    price: 9800000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 110000,
    engine: '3.5L V6',
    images: ['https://images.unsplash.com/photo-1550064824-8f993041ffe3?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=231da73f78e10d0d96d900913446633c997fe62c&profile_id=139&oauth2_token_id=57447761',
    featured: true,
    description: 'Family size SUV. 3 rows of seats, leather interior.',
    location: 'Port Harcourt'
  },
  {
    id: '4',
    brand: 'Toyota',
    model: 'Hilux Revo',
    year: 2019,
    price: 32000000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    mileage: 35000,
    engine: '2.8L Turbo Diesel',
    images: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: true,
    description: 'Rugged 2019 Toyota Hilux Revo. 4x4 capability.',
    location: 'Lagos'
  },
  {
    id: '5',
    brand: 'Toyota',
    model: 'Sienna',
    year: 2014,
    price: 7500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 92000,
    engine: '3.5L V6',
    images: ['https://images.unsplash.com/photo-1619682817481-e994891cd1f5?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/494252666.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: false,
    description: 'Perfect family van. 7-seater, very comfortable.',
    location: 'Ibadan'
  },
  {
    id: '6',
    brand: 'Toyota',
    model: 'Venza',
    year: 2013,
    price: 11000000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 78000,
    engine: '2.7L 4-Cylinder',
    images: ['https://images.unsplash.com/photo-1593714604578-d9e41b00c6c6?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=231da73f78e10d0d96d900913446633c997fe62c&profile_id=139&oauth2_token_id=57447761',
    featured: false,
    description: 'Stylish 2013 Toyota Venza. Panoramic roof.',
    location: 'Lagos'
  },
  {
    id: '7',
    brand: 'Toyota',
    model: 'Prado',
    year: 2020,
    price: 45000000,
    condition: 'New',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    mileage: 500,
    engine: '2.8L Turbo Diesel',
    images: ['https://images.unsplash.com/photo-1594502184342-2e12f877aa73?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/494252666.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: false,
    description: 'Brand New 2020 Toyota Prado. Full option.',
    location: 'Abuja'
  },
  {
    id: '8',
    brand: 'Toyota',
    model: 'Land Cruiser',
    year: 2022,
    price: 85000000,
    condition: 'New',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 100,
    engine: '3.5L V6 Twin-Turbo',
    images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: true,
    description: 'The King of the Road. 2022 Land Cruiser LC300.',
    location: 'Lagos'
  },
  {
    id: '9',
    brand: 'Toyota',
    model: 'Avalon',
    year: 2016,
    price: 13500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 65000,
    engine: '3.5L V6',
    images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/494252666.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: false,
    description: 'Luxury sedan. 2016 Toyota Avalon Limited.',
    location: 'Abuja'
  },
  {
    id: '10',
    brand: 'Toyota',
    model: 'Rav4',
    year: 2017,
    price: 15500000,
    condition: 'Foreign Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: 48000,
    engine: '2.5L 4-Cylinder',
    images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop'],
    videoUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=231da73f78e10d0d96d900913446633c997fe62c&profile_id=139&oauth2_token_id=57447761',
    featured: false,
    description: 'Compact SUV. 2017 Rav4 with AWD.',
    location: 'Lagos'
  },
  // ... Adding more to reach 50
  ...Array.from({ length: 40 }).map((_, i) => ({
    id: (i + 11).toString(),
    brand: 'Toyota',
    model: ['Camry', 'Corolla', 'Highlander', 'Rav4', 'Sienna', 'Venza', 'Prado', 'Hilux', 'Land Cruiser', 'Avalon', 'Tacoma', 'Tundra', '4Runner', 'Sequoia', 'Supra', 'Prius', 'Yaris', 'Matrix'][i % 18],
    year: 2010 + (i % 13),
    price: 4000000 + (i * 1000000),
    condition: (i % 3 === 0 ? 'New' : 'Foreign Used') as 'New' | 'Foreign Used' | 'Nigerian Used',
    transmission: 'Automatic' as 'Automatic' | 'Manual',
    fuelType: (i % 5 === 0 ? 'Diesel' : 'Petrol') as 'Petrol' | 'Diesel' | 'Hybrid',
    mileage: 10000 + (i * 5000),
    engine: i % 2 === 0 ? '2.5L 4-Cylinder' : '3.5L V6',
    images: [`https://picsum.photos/seed/toyota${i}/800/600`],
    videoUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=91079d69f30294088952f1d974c1417b916d167f&profile_id=165&oauth2_token_id=57447761',
    featured: i % 7 === 0,
    description: `Reliable Toyota ${['Camry', 'Corolla', 'Highlander', 'Rav4', 'Sienna', 'Venza', 'Prado', 'Hilux', 'Land Cruiser', 'Avalon', 'Tacoma', 'Tundra', '4Runner', 'Sequoia', 'Supra', 'Prius', 'Yaris', 'Matrix'][i % 18]} in excellent condition.`,
    location: ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano'][i % 5]
  }))
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Chidi Okoro',
    location: 'Lagos',
    comment: 'I got my Toyota Camry here and the process was so smooth. The car is in perfect condition!',
    rating: 5
  },
  {
    id: '2',
    name: 'Amina Yusuf',
    location: 'Abuja',
    comment: 'Best prices for Toyota cars in Nigeria. The WhatsApp support was very helpful.',
    rating: 5
  },
  {
    id: '3',
    name: 'Segun Adebayo',
    location: 'Ibadan',
    comment: 'Verified Toyota dealers indeed. I love my new Corolla!',
    rating: 5
  }
];
