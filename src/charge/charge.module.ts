import { Module } from '@nestjs/common';
import { ChargeService } from './charge.service';
import { ChargeController } from './charge.controller';
import { SharedModule } from '../shared/shared.module';
import { ChargeCategoryService } from './charge-category/charge-category.service';
import { UnitTypeService } from './unit-type/unit-type.service';

@Module({
  controllers: [ChargeController],
  providers: [ChargeService, ChargeCategoryService, UnitTypeService],
  imports: [SharedModule],
})
export class ChargeModule {}
