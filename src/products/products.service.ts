import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';


import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product, ProductDocument } from './schema/product.schema';

@Injectable()
export class ProductsService {

  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto) {

    try {
      return await this.productModel.create(createProductDto);
    } catch (error) {
      this.handleException(error);
    }
  }

  async findAll() {
    return this.productModel.find();
  }

  async findOne(term: string) {

    let product: ProductDocument | null = null;

    if (isValidObjectId(term)) {
      product = await this.productModel.findById(term);
    }

    if (!product) {
      product = await this.productModel.findOne({ sku: term });
    }

    if (!product) {
      product = await this.productModel.findOne({
        nombre: term.toLowerCase().trim(),
      });
    }

    if (!product) {
      throw new NotFoundException(
        `Product "${term}" no encontrado`,
      );
    }

    return product;
  }

  async update(term: string, updateProductDto: UpdateProductDto) {

    const product = await this.findOne(term);

    try {

      await this.productModel.updateOne(
        { _id: product._id },
        updateProductDto,
      );

      return {
        ...product.toJSON(),
        ...updateProductDto,
      };

    } catch (error) {
      this.handleException(error);
    }
  }

  async remove(id: string) {

    const product = await this.findOne(id);

    await this.productModel.deleteOne({ _id: product._id });

    return { message: 'Product eliminado' };
  }

  private handleException(error: any) {

    if (error.code === 11000) {
      throw new BadRequestException(
        `Dato duplicado: ${JSON.stringify(error.keyValue)}`,
      );
    }

    console.log(error);

    throw new InternalServerErrorException(
      'Error en servidor, revisar logs',
    );
  }
}