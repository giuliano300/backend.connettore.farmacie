import { Controller, Get, Param } from '@nestjs/common';
import { EnrichedService } from './enriched.service';

@Controller('enriched')
export class EnrichedController {
  constructor(private readonly enrichedService: EnrichedService) {}

  // Restituisce tutti i prodotti arricchiti per un customer
  @Get(':customerId')
  async getEnrichedProducts(@Param('customerId') customerId: string) {
    const products = await this.enrichedService.getReadyForMagento(customerId);
    return products;
  }
}
