export interface IaddNewPropertyPayload {
  title: string;
  description: string;
  location: string;
  city: string;
  categoryId: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqft: number;
  amenities: string[];
  images: string[];
}