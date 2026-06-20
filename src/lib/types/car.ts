export type CarCategory = "german" | "korean" | "electric";

export type SellRequestStatus = "new" | "reviewed" | "listed" | "rejected";

export interface Car {
  id: string;
  title: string;
  brand: string;
  category: CarCategory;
  year: number;
  mileage: number;
  price: number;
  fuel_type: string;
  transmission: string;
  color: string;
  condition: string;
  description: string | null;
  images: string[];
  is_featured: boolean;
  created_at: string;
}

export interface SellRequest {
  id: string;
  owner_name: string;
  owner_phone: string;
  car_brand: string;
  car_model: string;
  car_year: number;
  car_mileage: number | null;
  car_price: number | null;
  car_description: string | null;
  images: string[];
  status: SellRequestStatus;
  created_at: string;
}
