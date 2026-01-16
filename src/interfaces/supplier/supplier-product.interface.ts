export interface SupplierProduct {
  supplierId: string;
  sku: string;

  purchasePrice: number;
  stockQty: number;

  updatedAt: Date;
}
