export interface FarmamediaProduct {
  sku: string;                 // chiave unica
  name: string;                // nome reale
  description: string;
  images: string[];

  brand?: string;
  category?: string;

  updatedAt: Date;
}
