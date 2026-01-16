/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/require-await */
import { Injectable, Logger } from '@nestjs/common';
import { EnrichedProduct } from '../../schemas/enriched-product.schema';

@Injectable()
export class MagentoService {
  private readonly logger = new Logger(MagentoService.name);

  /**
   * Simula il push dei prodotti su Magento 2 via API
   */
  async pushProductsToMagento(products: EnrichedProduct[]): Promise<number> {
    // Qui andrà la logica reale per chiamare le API Magento 2
    // Per ora facciamo solo log
    this.logger.log(`Pushing ${products.length} products to Magento...`);

    products.forEach(p => {
      this.logger.debug(
        `Magento push: SKU=${p.sku}, customer=${p.customerId}, price=${p.price}, qty=${p.qty}, supplier=${p.supplierId}`,
      );
    });

    // Ritorniamo il numero di prodotti processati
    return products.length;
  }
}
