import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PatientService } from '../../service/patient.service';
import { SpinnerService } from '../../service/spinner.service';
import { Table } from 'primeng/table';
interface ColumnFilter {
  field: string;
  header: string;
  filterType: 'text' | 'date' | 'select';
  options?: any[];
}
@Component({
  selector: 'app-patients',
  templateUrl: './patients.component.html',
  styleUrl: './patients.component.scss'
})
export class PatientsComponent {
  @ViewChild('dt') dt!: Table;
  patients = [];
  totalRecords: number = 0;
  genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' }
  ];

  constructor(
    private patientService: PatientService,
    private router: Router,
    private confirmationService: ConfirmationService ,
    private spinner: SpinnerService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.getPatients();
  }

  getPatients(): void {
    this.spinner.show();
    this.patientService.getPatients()
      .subscribe({
        next: (patients: any) => {
          this.patients = patients;
          this.spinner.hide();
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to fetch patients'
          });
          this.spinner.hide();
        }
      });
  }
  exportCSV(table: Table): void {
    table.exportCSV();
  }
  filterByName(value: string): void {
    this.dt.filter(value, 'firstName', 'contains');
    this.dt.filter(value, 'lastName', 'contains');
}
  filterByFirstName(value: string): void {
    this.dt.filter(value, 'firstName', 'contains');
  }
  filterByLastName(value: string): void {
    this.dt.filter(value, 'lastName', 'contains');
  }
  viewPatient(patientId: number): void {
    this.router.navigate(['/patients', patientId]);
  }

  confirmDeletePatient(patientId: number): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this patient? This action cannot be undone.',
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.deletePatient(patientId);
      }
    });
  }

  deletePatient(patientId: number): void {
    this.spinner.show();
    this.patientService.deletePatientById(patientId)
      .subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Patient deleted successfully'
          });
          this.getPatients();
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to delete patient'
          });
          this.spinner.hide();
        }
      });
  }

}
