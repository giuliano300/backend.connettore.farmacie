import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RawHeronProductDocument = RawHeronProduct & Document;

@Schema({ timestamps: true })
export class RawHeronProduct {
  @Prop({ required: true })
  customerId: string; // l'azienda / farmacia

  @Prop({ required: true })
  sku: string; // codice AIC o SKU interno Heron

  @Prop()
  heronCode: string; // copia del codice originale da Heron

  @Prop({ default: 0 })
  qty: number; // giacenza disponibile

  @Prop({ required: true })
  price: number; // prezzo EShop

  @Prop()
  sourceFile: string; // nome file XML da cui è importato

  @Prop()
  importedAt: Date; // data importazione

  @Prop({ default: false })
  processed: boolean; // flag se già passato a Enriched / Magento
}

export const RawHeronProductSchema = SchemaFactory.createForClass(RawHeronProduct);
