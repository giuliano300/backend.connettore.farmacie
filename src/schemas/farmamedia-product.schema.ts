import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FarmamediaProductDocument = FarmamediaProduct & Document;

@Schema({ timestamps: true })
export class FarmamediaProduct {
  @Prop({ required: true, unique: true })
  sku: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ type: [String] })
  images: string[];

  @Prop()
  brand?: string;

  @Prop()
  category?: string;

  @Prop({ required: true })
  updatedAt: Date;
}

export const FarmamediaProductSchema =
  SchemaFactory.createForClass(FarmamediaProduct);
