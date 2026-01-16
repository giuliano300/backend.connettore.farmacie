import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SupplierProductDocument = SupplierProduct & Document;

@Schema({ timestamps: true })
export class SupplierProduct {
  @Prop({ required: true })
  supplierId: string;

  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  purchasePrice: number;

  @Prop({ required: true })
  stockQty: number;

  @Prop({ required: true })
  updatedAt: Date;
}

export const SupplierProductSchema =
  SchemaFactory.createForClass(SupplierProduct);
