import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [DashboardController],
  providers: [DashboardService],
  imports: [SharedModule],
})
export class DashboardModule {}
