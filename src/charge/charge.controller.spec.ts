import { Test, TestingModule } from '@nestjs/testing';
import { ChargeController } from './charge.controller';
import { ChargeService } from './charge.service';
import { UnitTypeService } from './unit-type/unit-type.service';
import { ChargeCategoryService } from './charge-category/charge-category.service';
import { SharedService } from '../shared/shared.service';

describe('ChargeController', () => {
  let controller: ChargeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChargeController],
      providers: [ChargeService,ChargeCategoryService,UnitTypeService,SharedService],
    }).compile();

    controller = module.get<ChargeController>(ChargeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
