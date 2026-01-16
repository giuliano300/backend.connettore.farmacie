import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SupplierProduct, SupplierProductDocument } from '../../schemas/supplier-product.schema';

@Injectable()
export class SupplierService {
  constructor(
    @InjectModel(SupplierProduct.name) private supplierModel: Model<SupplierProductDocument>,
  ) {}

  async getBySku(sku: string): Promise<SupplierProduct[]> {
    return this.supplierModel.find({ sku }).exec();
  }

  async upsertMany(products: Partial<SupplierProduct>[]) {
    const ops = products.map(p => ({
      updateOne: {
        filter: { sku: p.sku, supplierId: p.supplierId },
        update: { ...p, updatedAt: new Date() },
        upsert: true,
      },
    }));
    return this.supplierModel.bulkWrite(ops);
  }
}
