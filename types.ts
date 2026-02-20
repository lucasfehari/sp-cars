export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  type: CarType;
  image: string;
  mileage: string;
  transmission: string;
  status: 'Available' | 'Reserved' | 'Sold';
  specs: {
    hp: number;
    acceleration: string; // 0-100 km/h
    engine: string;
  }
}

export enum CarType {
  ALL = 'ALL MODELS',
  SUV = 'ARMORED SUV',
  SEDAN = 'EXECUTIVE SEDAN',
  COUPE = 'SPORT COUPE',
  CONVERTIBLE = 'OPEN TOP',
  SUPERCAR = 'HYPERCAR'
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FilterState {
  type: CarType;
  query: string;
}