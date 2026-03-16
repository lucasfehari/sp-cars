import { Car, CarType } from './types';

export const APP_NAME = "SP CARS LLC";
export const TAGLINE = "AUTHORITY IN MOTION.";
export const CONTACT_WHATSAPP = "16892072425"; // Format for API link
export const CONTACT_DISPLAY_PHONE = "(689) 207-2425";
export const CONTACT_EMAIL = "manager@spcarssales.com";
export const CONTACT_ADDRESS = "12822 W Colonial Dr, Winter Garden, FL 34787";

export const STORE_HOURS = [
  { day: "Mon - Fri", hours: "9:00 AM - 6:30 PM" },
  { day: "Sat", hours: "9:00 AM - 4:00 PM" },
  { day: "Sun", hours: "Closed" }
];

import gt3rs from './src/assets/images/gt3rs.png';
import g63 from './src/assets/images/g63.png';
import landrover from './src/assets/images/landrover-autobiography.png';
import bentley from './src/assets/images/bentley.png';

export const CARS: Car[] = [
  {
    id: '1',
    make: 'PORSCHE',
    model: '911 GT3 RS',
    year: 2024,
    price: 2450000,
    type: CarType.SUPERCAR,
    image: gt3rs,
    mileage: '1,200 MI',
    transmission: 'PDK',
    status: 'Available',
    specs: {
      hp: 518,
      acceleration: '3.0s',
      engine: '4.0L F6'
    }
  },
  {
    id: '2',
    make: 'MERCEDES-AMG',
    model: 'G63',
    year: 2023,
    price: 1850000,
    type: CarType.SUV,
    image: g63,
    mileage: '5,400 MI',
    transmission: '9G-TRONIC',
    status: 'Available',
    specs: {
      hp: 577,
      acceleration: '4.5s',
      engine: '4.0L V8'
    }
  },
  {
    id: '3',
    make: 'FERRARI',
    model: 'ROMA',
    year: 2022,
    price: 3100000,
    type: CarType.COUPE,
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=2070&auto=format&fit=crop',
    mileage: '3,100 MI',
    transmission: 'F1 DCT',
    status: 'Reserved',
    specs: {
      hp: 612,
      acceleration: '3.4s',
      engine: '3.9L V8'
    }
  },
  {
    id: '4',
    make: 'LAND ROVER',
    model: 'AUTOBIOGRAPHY',
    year: 2024,
    price: 1200000,
    type: CarType.SUV,
    image: landrover,
    mileage: '0 MI',
    transmission: 'ZF 8-SPEED',
    status: 'Available',
    specs: {
      hp: 523,
      acceleration: '4.4s',
      engine: '4.4L V8'
    }
  },
  {
    id: '5',
    make: 'BENTLEY',
    model: 'CONTINENTAL GT',
    year: 2021,
    price: 2150000,
    type: CarType.COUPE,
    image: bentley,
    mileage: '12,500 MI',
    transmission: '8-SPEED',
    status: 'Available',
    specs: {
      hp: 542,
      acceleration: '3.9s',
      engine: '4.0L V8'
    }
  },
  {
    id: '6',
    make: 'ROLLS-ROYCE',
    model: 'GHOST',
    year: 2022,
    price: 4500000,
    type: CarType.SEDAN,
    image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=1974&auto=format&fit=crop',
    mileage: '2,800 MI',
    transmission: '8-SPEED',
    status: 'Sold',
    specs: {
      hp: 563,
      acceleration: '4.8s',
      engine: '6.75L V12'
    }
  }
];

export const NAV_LINKS = [
  { label: 'HOME', href: '/' },
  /*{ label: 'ABOUT', href: '#about' },*/
  { label: 'CLIENTS', href: '#clients' },
  { label: 'CONTACT', href: '#contact' },
];