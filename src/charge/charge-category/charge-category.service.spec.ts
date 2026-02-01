import { Test, TestingModule } from '@nestjs/testing';
import { ChargeCategoryService } from './charge-category.service';
import { SharedService } from '../../shared/shared.service';

describe('ChargeCategoryService', () => {
  let service: ChargeCategoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChargeCategoryService,SharedService],
    }).compile();

    service = module.get<ChargeCategoryService>(ChargeCategoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
