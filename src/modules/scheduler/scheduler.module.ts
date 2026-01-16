import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { SchedulerService } from './scheduler.service';
import { HeronModule } from '../heron/heron.module';
import { FarmamediaModule } from '../farmamedia/farmamedia.module';
import { SupplierModule } from '../supplier/supplier.module';
import { EnrichedModule } from '../enriched/enriched.module';
import { MagentoModule } from '../magento/magento.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    HeronModule,
    FarmamediaModule,
    SupplierModule,
    EnrichedModule,
    MagentoModule,
  ],
  providers: [SchedulerService],
})
export class SchedulerModule {}
