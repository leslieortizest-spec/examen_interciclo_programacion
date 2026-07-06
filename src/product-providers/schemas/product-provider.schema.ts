import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProductProviderDocument = ProductProvider & Document;

@Schema()
export class ProductProvider {

  @Prop({ type: Types.ObjectId, ref: 'Provider', required: true })
  proveedorId: string;

  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  productoId: string;

  @Prop({ required: true })
  precioCompra: number;

  @Prop({ required: true })
  tiempoEntregaDias: number;
}

export const ProductProviderSchema =
  SchemaFactory.createForClass(ProductProvider);