import { Module } from '@nestjs/common';
import { SupplierService } from './supplier.service';
import { MongooseModule } from '@nestjs/mongoose';
import { SupplierProduct, SupplierProductSchema } from 'src/schemas/supplier-product.schema';

@Module({
imports: [
    MongooseModule.forFeature([
      { name: SupplierProduct.name, schema: SupplierProductSchema },
    ]),
  ],
  providers: [SupplierService],
  exports: [SupplierService],
})
export class SupplierModule {}
