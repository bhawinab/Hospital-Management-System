import { Module } from '@nestjs/common';
import { PrescriptionsService } from './prescriptions.service';
import { PrescriptionsController } from './prescriptions.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [PrescriptionsController],
  providers: [PrescriptionsService],
  imports: [SharedModule],
})
export class PrescriptionsModule {}
