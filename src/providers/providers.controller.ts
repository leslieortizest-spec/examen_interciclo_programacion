import {Body,Controller,Delete,Get,Param,Patch,Post} from '@nestjs/common';
import { ProvidersService } from './providers.service';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';

@Controller('providers')
export class ProvidersController {

  constructor(
    private readonly providersService: ProvidersService,
  ) {}

  @Post()
  create(
    @Body() createProviderDto: CreateProviderDto,
  ) {
    return this.providersService.create(createProviderDto);
  }

  @Get()
  findAll() {
    return this.providersService.findAll();
  }

  @Get(':term')
  findOne(
    @Param('term') term: string,
  ) {
    return this.providersService.findOne(term);
  }

  @Patch(':term')
  update(
    @Param('term') term: string,
    @Body() updateProviderDto: UpdateProviderDto,
  ) {
    return this.providersService.update(term, updateProviderDto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.providersService.remove(id);
  }
}