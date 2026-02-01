import { Test, TestingModule } from '@nestjs/testing';
import { BedController } from './bed.controller';
import { BedService } from './bed.service';

describe('BedController', () => {
  let controller: BedController;
  let mockBedService = {
    getBeds : jest.fn(()=>{
      return [
        { id: 1, name: 'Bed 1',description: 'Bed 1 description'}
      ]
    })
  };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BedController],
      providers: [BedService],
    }).overrideProvider(BedService).useValue(mockBedService).compile();

    controller = module.get<BedController>(BedController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return an array of beds', async () => {
    expect(await controller.getBeds()).toEqual([
      { id: 1,name: 'Bed 1', description: 'Bed 1 description' }
    ]);
  });
  it('should return an empty array if no beds are available', async () => {
    mockBedService.getBeds.mockReturnValueOnce([]);
    const result = await controller.getBeds();
    expect(result).toEqual([]);
  });
});
