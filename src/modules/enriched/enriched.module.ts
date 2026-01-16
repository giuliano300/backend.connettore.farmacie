import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EnrichedService } from './enriched.service';
import { EnrichedProduct, EnrichedProductSchema } from '../../schemas/enriched-product.schema';
import { FarmamediaModule } from '../farmamedia/farmamedia.module';
import { SupplierModule } from '../supplier/supplier.module';
import { EnrichedController } from './enriched.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: EnrichedProduct.name, schema: EnrichedProductSchema }]),
    FarmamediaModule,
    SupplierModule,
  ],
  providers: [EnrichedService],
  exports: [EnrichedService],
  controllers: [EnrichedController]
})
export class EnrichedModule {}
