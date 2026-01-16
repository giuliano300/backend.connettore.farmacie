import { Controller, Get, Param } from '@nestjs/common';
import { HeronService } from './heron.service';
import * as path from 'path';

@Controller('heron')
export class HeronController {
  constructor(private readonly heronService: HeronService) {}

  // Legge prodotti raw dal file XML per un customer
  @Get(':customerId')
  async getRawProducts(@Param('customerId') customerId: string) {
    const xmlPath = path.join(__dirname, '..', '..', 'test-files', `${customerId}-heron.xml`);
    const products = await this.heronService.importFromFile(customerId, xmlPath);
    return products;
  }
}
