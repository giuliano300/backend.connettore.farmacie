import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HeronModule } from './modules/heron/heron.module';
import { FarmamediaModule } from './modules/farmamedia/farmamedia.module';
import { SupplierModule } from './modules/supplier/supplier.module';
import { EnrichedModule } from './modules/enriched/enriched.module';
import { MagentoModule } from './modules/magento/magento.module';
import { SchedulerModule } from './modules/scheduler/scheduler.module';
import { CustomerModule } from './modules/customer/customer.module';
import { ImportLogModule } from './modules/import-log/import-log.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI', {
          infer: true,
        }),
      }),
    }),
    HeronModule,
    FarmamediaModule,
    SupplierModule,
    EnrichedModule,
    MagentoModule,
    SchedulerModule,
    CustomerModule,
    ImportLogModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
