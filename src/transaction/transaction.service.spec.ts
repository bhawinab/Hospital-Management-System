import { Test, TestingModule } from '@nestjs/testing';
import { TransactionService } from './transaction.service';
import { ConfigService } from '../config/config.service';
import { SharedService } from '../shared/shared.service';

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransactionService,ConfigService,SharedService],
    }).compile();

    service = module.get<TransactionService>(TransactionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
