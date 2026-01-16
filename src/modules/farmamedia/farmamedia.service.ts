import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FarmamediaProduct, FarmamediaProductDocument } from '../../schemas/farmamedia-product.schema';

@Injectable()
export class FarmamediaService {
  constructor(
    @InjectModel(FarmamediaProduct.name) private fmModel: Model<FarmamediaProductDocument>,
  ) {}

  async getBySku(sku: string): Promise<FarmamediaProduct | null> {
    // cerca nel DB prima di chiamare un servizio esterno
    let product = await this.fmModel.findOne({ sku }).exec();
    if (!product) {
      // se non esiste, puoi richiamare servizio esterno e salvare
      product = await this.fmModel.create({
        sku,
        name: `Nome reale ${sku}`,
        description: `Descrizione prodotto ${sku}`,
        images: [`https://example.com/${sku}.jpg`],
      });
    }
    return product;
  }

  async upsert(product: Partial<FarmamediaProduct>): Promise<FarmamediaProduct> {
    return this.fmModel.findOneAndUpdate(
      { sku: product.sku },
      { ...product, updatedAt: new Date() },
      { upsert: true, new: true },
    ).exec();
  }

  async importMany(products: Partial<FarmamediaProduct>[]) {
    const ops = products.map(p => ({
      updateOne: {
        filter: { sku: p.sku },
        update: { ...p, updatedAt: new Date() },
        upsert: true,
      },
    }));
    return this.fmModel.bulkWrite(ops);
  }
}
