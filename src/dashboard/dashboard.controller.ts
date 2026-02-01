import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}
  @Get('todays-stats')
  getTodaysStats() {
    return this.dashboardService.getTodaysStats();
  }

  @Get('upcoming-appointments')
  getUpcomingAppointments() {
    return this.dashboardService.getUpcomingAppointments();
  }

  @Get('low-stock-alerts')
  getLowStockAlerts() {
    return this.dashboardService.getLowStockAlerts();
  }

  @Get('patient-demographics')
  getPatientDemographics() {
    return this.dashboardService.getPatientDemographics();
  }
  @Get('expiring-medications')
  getExpiringMedications() {
    return this.dashboardService.getExpiringMedications();
  }
}
