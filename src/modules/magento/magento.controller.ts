import { Controller, Post, Body } from '@nestjs/common';
import { MagentoService } from './magento.service';
import { EnrichedProduct } from '../../schemas/enriched-product.schema';

@Controller('magento')
export class MagentoController {
  constructor(private readonly magentoService: MagentoService) {}

  // Push dei prodotti su Magento (simulato)
  @Post('push')
  async pushProducts(@Body() products: EnrichedProduct[]) {
    const count = await this.magentoService.pushProductsToMagento(products);
    return { pushed: count };
  }
}
