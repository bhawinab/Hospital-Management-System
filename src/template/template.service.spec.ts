import { Test, TestingModule } from '@nestjs/testing';
import { TemplateService } from './template.service';
import { SharedService } from '../shared/shared.service';

describe('TemplateService', () => {
  let service: TemplateService;
  const mockSharedService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TemplateService,SharedService],
    }).overrideProvider(SharedService).useValue(mockSharedService).compile();

    service = module.get<TemplateService>(TemplateService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  
});
