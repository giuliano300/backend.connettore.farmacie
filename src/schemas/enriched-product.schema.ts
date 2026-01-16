import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EnrichedProductDocument = EnrichedProduct & Document;

@Schema({ timestamps: true })
export class EnrichedProduct {
  @Prop({ required: true })
  customerId: string;

  @Prop({ required: true })
  sku: string;

  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop([String])
  images: string[];

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  qty: number;

  @Prop({ default: false })
  readyForMagento: boolean;

  @Prop() // <-- aggiungi questo
  supplierId?: string; // fornitore selezionato, null se Heron
}

export const EnrichedProductSchema = SchemaFactory.createForClass(EnrichedProduct);
