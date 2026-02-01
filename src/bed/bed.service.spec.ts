import { Test, TestingModule } from '@nestjs/testing';
import { BedService } from './bed.service';
import { SharedService } from '../shared/shared.service';

describe('BedService', () => {
  let service: BedService;
  const mockSharedService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BedService,SharedService],
    }).compile();

    service = module.get<BedService>(BedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
