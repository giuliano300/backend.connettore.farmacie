import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { CustomerService } from '../customer/customer.service';
import { HeronService } from '../heron/heron.service';

@Injectable()
export class RetryImportJob {
  constructor(
    private readonly customerService: CustomerService,
    private readonly heronService: HeronService,
  ) {}

  @Cron('0 */30 * * * *') // ogni 30 minuti
  async retryFailedImports() {
    const customers = await this.customerService.findAllActive();

    for (const customer of customers) {
      await this.heronService.importFromCustomerFolder(customer);
    }
  }
}
