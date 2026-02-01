import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientsRoutingModule } from './patients-routing.module';
import { PatientsComponent } from './patients.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PatientFormComponent } from './patient-form/patient-form.component';
import { PatientViewComponent } from './patient-view/patient-view.component';
import { NewPatientDialogComponent } from './patient-form/new-petient-dialog/new-petient-dialog.component';
import { SpeedDialModule } from 'primeng/speeddial';
import { SelectButtonModule } from 'primeng/selectbutton';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { CalendarModule } from 'primeng/calendar';

@NgModule({
  declarations: [PatientsComponent,PatientFormComponent,PatientViewComponent,NewPatientDialogComponent],
  imports: [
    CommonModule,
    PatientsRoutingModule,
    SharedModule,
    SpeedDialModule,
    SelectButtonModule,
    OverlayPanelModule,
    CalendarModule
  ],
  providers: [ConfirmationService,MessageService  ]
})
export class PatientsModule { }
