import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Prisma } from '@prisma/client';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: any) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll(@Query('_embed') embedBatches?: string) {
    if (embedBatches === 'batches') {
      return this.productsService.findAllWithBatches();
    } else {
      return this.productsService.findAll();
    }
  }

  @Get('list')
  findAllList() {
    return this.productsService.findAllList();
  }

  @Get('sale')
  findAllSale() {
    return this.productsService.findAllSale();
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }
  @Get(':id/batches')
  findBatches(@Param('id') id: string) {
    return this.productsService.findBatches(+id);
  }

  @Post(':id/batches')
  createBatch(
    @Param('id') id: string,
    @Body() createBatchDto: Prisma.BatchCreateInput,
  ) {
    try {
      return this.productsService.createBatch(+id, createBatchDto);
    } catch (e) {
      return e.message;
    }
  }

  @Put(':id/batches/:batchId')
  updateBatch(
    @Param('id') id: string,
    @Param('batchId') batchId: string,
    @Body() updateBatchDto: Prisma.BatchUpdateInput,
  ) {
    return this.productsService.updateBatch(+id, +batchId, updateBatchDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
  @Delete(':id/batches/:batchId')
  removeBatch(@Param('id') id: string, @Param('batchId') batchId: string) {
    return this.productsService.removeBatch(+id, +batchId);
  }
}
