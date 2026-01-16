export interface MagentoProduct {
  customerId: string;

  sku: string;
  name: string;
  description: string;
  images: string[];

  price: number;
  qty: number;

  status: 'enabled' | 'disabled';
}
