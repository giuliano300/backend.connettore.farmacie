import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CustomerDocument = Customer & Document;

@Schema({ timestamps: true })
export class Customer {
  @Prop({ required: true, unique: true })
  _id: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  magentoBaseUrl: string;

  @Prop({ required: true })
  magentoStoreCode: string;

  @Prop({ required: true })
  managementFolder: string;

  @Prop({ default: true })
  active: boolean;
}

export const CustomerSchema = SchemaFactory.createForClass(Customer);
