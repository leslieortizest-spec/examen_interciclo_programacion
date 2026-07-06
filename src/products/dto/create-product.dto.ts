import { IsString } from 'class-validator';

export class CreateProductDto {

  @IsString()
  nombre: string;

  @IsString()
  sku: string;

  @IsString()
  categoria: string;
}