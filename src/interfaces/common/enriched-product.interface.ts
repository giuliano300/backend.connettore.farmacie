export interface EnrichedProduct {
  customerId: string;
  sku: string;

  // dati Farmamedia
  name: string;
  description: string;
  images: string[];

  // dati Heron
  price: number;          // prezzo finale scelto (Heron o supplier)
  qty: number;            // quantità finale
  supplierId?: string;    // null se Heron, altrimenti fornitore scelto
  readyForMagento: boolean;
}
