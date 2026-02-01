import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppointmentFormComponent } from './appointment-form/appointment-form.component';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { TodayAppointmentComponent } from './today-appointment/today-appointment.component';
import { PrescriptionComponent } from './prescription/prescription.component';

const routes: Routes = [
  {
    path: '',
    component: AppointmentListComponent
  },
  {
    path:'today',
    component: TodayAppointmentComponent
  },
  {
    path: 'new',
    component: AppointmentFormComponent 
  
  },
  {
    path: 'new/:id',
    component: AppointmentFormComponent
  },
  {
    path: ':id/:mode',
    component: AppointmentFormComponent
  },
  {
    path:':id',
    component: PrescriptionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppointmentRoutingModule { }
