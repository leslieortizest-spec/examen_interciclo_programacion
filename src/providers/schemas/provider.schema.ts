import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProviderDocument = Provider & Document;

@Schema()
export class Provider {

  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true, unique: true })
  ruc: string;

  @Prop()
  telefono: string;

  @Prop({ default: true })
  activo: boolean;
}

export const ProviderSchema = SchemaFactory.createForClass(Provider);