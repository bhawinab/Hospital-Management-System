import { Module } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { PatientsController } from './patients.controller';
import { SharedModule } from '../shared/shared.module';
import { AppointmentsService } from '../appointments/appointments.service';

@Module({
  controllers: [PatientsController],
  providers: [PatientsService, AppointmentsService],
  imports: [SharedModule],
})
export class PatientsModule {}
