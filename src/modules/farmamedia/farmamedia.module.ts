import { Module } from '@nestjs/common';
import { FarmamediaService } from './farmamedia.service';
import { MongooseModule } from '@nestjs/mongoose';
import { FarmamediaProduct, FarmamediaProductSchema } from 'src/schemas/farmamedia-product.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FarmamediaProduct.name, schema: FarmamediaProductSchema },
    ]),
  ],
  providers: [FarmamediaService],
  exports: [FarmamediaService],
})
export class FarmamediaModule {}
