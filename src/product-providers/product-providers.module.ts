import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ProductProvidersService } from './product-providers.service';
import { ProductProvidersController } from './product-providers.controller';

import { ProductProvider, ProductProviderSchema } from './schemas/product-provider.schema';
import { Provider, ProviderSchema } from '../providers/schemas/provider.schema';
import { Product, ProductSchema } from 'src/products/schema/product.schema';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ProductProvider.name, schema: ProductProviderSchema },
      { name: Provider.name, schema: ProviderSchema },
      { name: Product.name, schema: ProductSchema },
    ]),
  ],
  controllers: [ProductProvidersController],
  providers: [ProductProvidersService],
})
export class ProductProvidersModule {}