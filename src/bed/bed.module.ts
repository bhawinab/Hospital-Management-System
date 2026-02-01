import { Module } from '@nestjs/common';
import { BedService } from './bed.service';
import { BedController } from './bed.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [BedController],
  providers: [BedService],
  imports : [SharedModule]
})
export class BedModule {
}
