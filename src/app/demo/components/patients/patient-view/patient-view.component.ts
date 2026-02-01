import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { PatientService } from 'src/app/demo/service/patient.service';
import { SharedService } from 'src/app/demo/service/shared.service';

@Component({
  selector: 'app-patient-view',
  templateUrl: './patient-view.component.html',
  styleUrls: ['./patient-view.component.scss']
})
export class PatientViewComponent implements OnInit {
  patientId: number;
  patient: any;
  appointments: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private messageService: MessageService,
    private sharedService: SharedService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.patientId = +params['id']; // Parse patientId as a number
      this.fetchPatient();
    });
  }

  fetchPatient(): void {
    this.patientService.getPatientById(this.patientId).subscribe({
      next: (patient) => {
        this.patient = patient;
        this.fetchAppointments();
      },
      error: (error) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not fetch patient details.' });
        console.error('Error fetching patient details:', error);
      }
    });
  }

  fetchAppointments(): void {
    this.patientService.getAppointmentsForPatient(this.patientId).subscribe({
      next: (appointments:any) => {
        this.appointments = appointments;
      },
      error: (error) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not fetch appointments.' });
        console.error('Error fetching appointments:', error);
      }
    });
  }

  viewAppointment(id: number): void {
    let URL = this.sharedService.getAppointmentsLink(id);
    this.router.navigate([URL]);
  }
  getStatusSeverity(status: string): string {
    switch(status.toLowerCase()) {
        case 'completed': return 'success';
        case 'scheduled': return 'info';
        case 'cancelled': return 'danger';
        case 'pending': return 'warning';
        default: return 'secondary';
    }
}

}