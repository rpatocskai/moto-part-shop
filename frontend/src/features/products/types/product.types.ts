export interface Product {
  id: string;
  sku: string; // Pl. HF204
  oemNumbers: string[]; // Gyári referencia cikkszámok
  name: string;
  slug: string;
  description?: string;
  brand: string; // Pl. Hiflofiltro, Brembo, NGK, DID
  priceHuf: number;
  stockQuantity: number;
  imageUrl?: string;
  isActive: boolean;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
}
