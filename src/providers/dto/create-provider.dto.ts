import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateProviderDto {

  @IsString()
  nombre: string;

  @IsString()
  ruc: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}