import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [SharedModule],
})
export class ProductsModule {}
