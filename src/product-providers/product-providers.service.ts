import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';

import { ProductProvider, ProductProviderDocument } from './schemas/product-provider.schema';
import { Provider, ProviderDocument } from '../providers/schemas/provider.schema';

import { CreateProductProviderDto } from './dto/create-product-provider.dto';
import { Product, ProductDocument } from 'src/products/schema/product.schema';

@Injectable()
export class ProductProvidersService {

  constructor(
    @InjectModel(ProductProvider.name)
    private readonly ppModel: Model<ProductProviderDocument>,

    @InjectModel(Provider.name)
    private readonly providerModel: Model<ProviderDocument>,

    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}


  async create(dto: CreateProductProviderDto) {

    const proveedorId = dto.proveedorId;
    const productoId = dto.productoId;


    if (!isValidObjectId(proveedorId)) {
      throw new BadRequestException('ProveedorId inválido');
    }

    
    if (!isValidObjectId(productoId)) {
      throw new BadRequestException('ProductoId inválido');
    }

    
    const provider = await this.providerModel.findById(proveedorId);
    if (!provider) {
      throw new NotFoundException('Proveedor no existe');
    }

    
    const product = await this.productModel.findById(productoId);
    if (!product) {
      throw new NotFoundException('Producto no existe');
    }

    
    try {
      return await this.ppModel.create(dto);
    } catch (error) {
      throw new BadRequestException('Error al crear relación');
    }
  }


  async findByProvider(providerId: string) {

    if (!isValidObjectId(providerId)) {
      throw new BadRequestException('ProviderId inválido');
    }

    const data = await this.ppModel
      .find({ proveedorId: providerId })
      .populate('productoId')
      .populate('proveedorId');

    if (!data.length) {
      throw new NotFoundException('No hay productos para este proveedor');
    }

    return data;
  }

 
  async findAll() {
    return this.ppModel.find()
      .populate('productoId')
      .populate('proveedorId');
  }
}