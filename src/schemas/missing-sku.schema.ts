import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MissingSkuDocument = MissingSku & Document;

@Schema({ timestamps: true })
export class MissingSku {
  @Prop({ required: true })
  sku: string;

  @Prop({ required: true })
  customerId: string;

  @Prop({ required: true })
  source: 'heron';

  @Prop({ default: false })
  resolved: boolean;

  @Prop({ required: true })
  detectedAt: Date;
}

export const MissingSkuSchema = SchemaFactory.createForClass(MissingSku);
