import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MagentoProductDocument = MagentoProduct & Document;

@Schema({ timestamps: true })
export class MagentoProduct {
  @Prop({ required: true })
  customerId: string;

  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ type: [String] })
  images: string[];

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  qty: number;

  @Prop({ default: 'enabled' })
  status: 'enabled' | 'disabled';
}

export const MagentoProductSchema =
  SchemaFactory.createForClass(MagentoProduct);
