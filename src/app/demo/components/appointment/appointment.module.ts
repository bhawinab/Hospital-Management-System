import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AppointmentRoutingModule } from './appointment-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { AppointmentFormComponent } from './appointment-form/appointment-form.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { TodayAppointmentComponent } from './today-appointment/today-appointment.component';
import { PrescriptionComponent } from './prescription/prescription.component';
import { AutoCompleteModule } from 'primeng/autocomplete'; 
import { OverviewComponent } from './prescription/overview/overview.component';
import { PatientChargeListComponent } from './prescription/patient-charge-list/patient-charge-list.component';
import { PatientTreatementHistoryComponent } from './prescription/patient-treatement-history/patient-treatement-history.component';



@NgModule({
  declarations: [AppointmentFormComponent,AppointmentListComponent,TodayAppointmentComponent,
    PrescriptionComponent,
    OverviewComponent,
    PatientChargeListComponent,
    PatientTreatementHistoryComponent
    ],
  imports: [
    CommonModule,
    AppointmentRoutingModule,
    SharedModule,
    AutoCompleteModule
  ],
  providers: [MessageService , ConfirmationService]
})
export class AppointmentModule { }
