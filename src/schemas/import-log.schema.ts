import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ImportLogDocument = ImportLog & Document;

@Schema({ timestamps: true })
export class ImportLog {
  @Prop({ required: true, unique: true })
  _id: string;
  
  @Prop({ required: true })
  fileName: string;

  @Prop({ required: true })
  fileHash: string;

  @Prop({ required: true })
  customerId: string;

  @Prop({ default: 'pending' })
  status: 'pending' | 'success' | 'error';

  @Prop()
  errorMessage?: string;
}

export const ImportLogSchema = SchemaFactory.createForClass(ImportLog);
