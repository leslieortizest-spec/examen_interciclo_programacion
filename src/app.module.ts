import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';

import { ProvidersModule } from './providers/providers.module';
import { ProductsModule } from './products/products.module';
import { ProductProvidersModule } from './product-providers/product-providers.module';

@Module({
  imports: [
    ConfigModule.forRoot(),

    MongooseModule.forRoot(process.env.MONGODB!),

    ProvidersModule,
    ProductsModule,
    ProductProvidersModule,
  ],
})
export class AppModule {}