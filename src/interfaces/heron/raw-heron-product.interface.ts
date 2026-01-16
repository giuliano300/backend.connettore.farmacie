export interface RawHeronProduct {
  customerId: string;        // farmacia
  sku: string;               // SKU gestionale
  heronCode: string;         // codice interno gestionale

  qty: number;
  price: number;

  sourceFile: string;
  importedAt: Date;
}
