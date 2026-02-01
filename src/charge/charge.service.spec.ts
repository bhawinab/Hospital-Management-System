import { Test, TestingModule } from '@nestjs/testing';
import { ChargeService } from './charge.service';
import { SharedService } from '../shared/shared.service';

describe('ChargeService', () => {
  let service: ChargeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChargeService,SharedService],
    }).compile();

    service = module.get<ChargeService>(ChargeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
