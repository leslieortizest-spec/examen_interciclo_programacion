import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';

import { ProductProvidersService } from './product-providers.service';
import { CreateProductProviderDto } from './dto/create-product-provider.dto';

@Controller('product-providers')
export class ProductProvidersController {

  constructor(
    private readonly service: ProductProvidersService,
  ) {}

  @Post()
  create(@Body() dto: CreateProductProviderDto) {
    return this.service.create(dto);
  }

  @Get('provider/:providerId')
  findByProvider(@Param('providerId') providerId: string) {
    return this.service.findByProvider(providerId);
  }
}