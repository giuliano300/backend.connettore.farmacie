import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HeronService } from './heron.service';
import { RawHeronProduct, RawHeronProductSchema } from '../../schemas/raw-heron-product.schema';
import { HeronController } from './heron.controller';
import { ImportLogModule } from '../import-log/import-log.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: RawHeronProduct.name, schema: RawHeronProductSchema }]),
    ImportLogModule
  ],
  providers: [HeronService],
  exports: [HeronService],
  controllers: [HeronController]
})
export class HeronModule {}
