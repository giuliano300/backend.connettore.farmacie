import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type HeronProductDocument = RawHeronProduct & Document;

@Schema({ timestamps: true })
export class RawHeronProduct {
  @Prop({ required: true })
  customerId: string;

  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  heronCode: string;

  @Prop({ required: true })
  qty: number;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  sourceFile: string;

  @Prop({ required: true })
  importedAt: Date;
}

export const RawHeronProductSchema =
  SchemaFactory.createForClass(RawHeronProduct);
