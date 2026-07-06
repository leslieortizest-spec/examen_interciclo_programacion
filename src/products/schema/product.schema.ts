import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema()
export class Product {

  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true, unique: true })
  sku: string;

  @Prop()
  categoria: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);