import { Test, TestingModule } from '@nestjs/testing';
import { UnitTypeService } from './unit-type.service';
import { SharedService } from '../../shared/shared.service';

describe('UnitTypeService', () => {
  let service: UnitTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UnitTypeService,SharedService],
    }).compile();

    service = module.get<UnitTypeService>(UnitTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
