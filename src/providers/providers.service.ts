import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';

import { Provider, ProviderDocument } from './schemas/provider.schema';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';

@Injectable()
export class ProvidersService {

  constructor(
    @InjectModel(Provider.name)
    private readonly providerModel: Model<ProviderDocument>,
  ) {}

  async create(createProviderDto: CreateProviderDto) {

    try {
      return await this.providerModel.create(createProviderDto);
    } catch (error) {
      this.handleException(error);
    }
  }

  async findAll() {
    return this.providerModel.find();
  }

  async findOne(term: string) {

    let provider: ProviderDocument | null = null;

    if (isValidObjectId(term)) {
      provider = await this.providerModel.findById(term);
    }

    if (!provider) {
      provider = await this.providerModel.findOne({ ruc: term });
    }

    if (!provider) {
      provider = await this.providerModel.findOne({
        nombre: term.toLowerCase().trim(),
      });
    }

    if (!provider) {
      throw new NotFoundException(
        `Provider con "${term}" no encontrado`,
      );
    }

    return provider;
  }

  async update(term: string, updateProviderDto: UpdateProviderDto) {

    const provider = await this.findOne(term);

    try {

      await this.providerModel.updateOne(
        { _id: provider._id },
        updateProviderDto,
      );

      return {
        ...provider.toJSON(),
        ...updateProviderDto,
      };

    } catch (error) {
      this.handleException(error);
    }
  }

  async remove(id: string) {

    const provider = await this.findOne(id);

    await this.providerModel.deleteOne({ _id: provider._id });

    return { message: 'Provider eliminado' };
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