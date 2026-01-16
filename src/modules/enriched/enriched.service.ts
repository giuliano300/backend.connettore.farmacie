import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RawHeronProduct } from '../../schemas/raw-heron-product.schema';
import { EnrichedProduct, EnrichedProductDocument } from '../../schemas/enriched-product.schema';
import { FarmamediaService } from '../farmamedia/farmamedia.service';
import { SupplierService } from '../supplier/supplier.service';

@Injectable()
export class EnrichedService {
  constructor(
    @InjectModel(EnrichedProduct.name) private enrichedModel: Model<EnrichedProductDocument>,
    private farmamediaService: FarmamediaService,
    private supplierService: SupplierService,
  ) {}

  /**
   * Arricchisce i prodotti Heron con Farmamedia e dati dei fornitori
   */
  async enrichProducts(rawProducts: RawHeronProduct[]): Promise<EnrichedProduct[]> {
    const enriched: EnrichedProduct[] = [];

    for (const product of rawProducts) {
      // --- 1. Prendo nome reale, descrizione e immagini da Farmamedia ---
      const farmamedia = await this.farmamediaService.getBySku(product.sku);

      if (!farmamedia) {
        // se non c'è Farmamedia, prodotto non pronto
        enriched.push({
          customerId: product.customerId,
          sku: product.sku,
          name: '',
          description: '',
          images: [],
          price: product.price,
          qty: product.qty,
          readyForMagento: false,
        });
        continue;
      }

      // --- 2. Inizializzo prezzo e quantità con Heron ---
      let finalPrice = product.price;
      let finalQty = product.qty;
      let supplierId: string | undefined;

      // --- 3. Se Heron non ha disponibilità, controllo fornitori ---
      if (finalQty <= 0) {
        const suppliers = await this.supplierService.getBySku(product.sku);
        const availableSuppliers = suppliers.filter(s => s.stockQty >= 5);

        if (availableSuppliers.length > 0) {
          // scelgo il fornitore con prezzo più basso
          const bestSupplier = availableSuppliers.reduce((prev, curr) =>
            curr.purchasePrice < prev.purchasePrice ? curr : prev
          );
          finalPrice = bestSupplier.purchasePrice;
          finalQty = bestSupplier.stockQty;
          supplierId = bestSupplier.supplierId;
        }
      }

      // --- 4. Creo prodotto arricchito ---
      enriched.push({
        customerId: product.customerId,
        sku: product.sku,
        name: farmamedia.name,
        description: farmamedia.description,
        images: farmamedia.images,
        price: finalPrice,
        qty: finalQty,
        supplierId,
        readyForMagento: finalQty > 0,
      });
    }

    // --- 5. Salvo tutti i prodotti Enriched su DB ---
    await this.enrichedModel.insertMany(enriched);

    return enriched;
  }

  /**
   * Recupera tutti i prodotti arricchiti pronti per Magento per un customer
   */
  async getReadyForMagento(customerId: string): Promise<EnrichedProduct[]> {
    return this.enrichedModel.find({ customerId, readyForMagento: true }).exec();
  }

  /**
   * Elimina prodotti arricchiti di un customer (utile per reset)
   */
  async deleteAllByCustomer(customerId: string) {
    return this.enrichedModel.deleteMany({ customerId }).exec();
  }
}
