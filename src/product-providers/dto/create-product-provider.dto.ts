import { IsNumber, IsString } from 'class-validator';

export class CreateProductProviderDto {

  @IsString()
  proveedorId: string;

  @IsString()
  productoId: string;

  @IsNumber()
  precioCompra: number;

  @IsNumber()
  tiempoEntregaDias: number;
}