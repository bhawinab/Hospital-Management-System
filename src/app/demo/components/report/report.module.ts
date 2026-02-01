import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportRoutingModule } from './report-routing.module';
import { SalesReportComponent } from './sales-report/sales-report.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ChartModule } from 'primeng/chart';


@NgModule({
  declarations: [SalesReportComponent],
  imports: [
    CommonModule,
    ReportRoutingModule,
    SharedModule,
    ChartModule
  ],
  providers: [MessageService,ConfirmationService]
})
export class ReportModule { }
