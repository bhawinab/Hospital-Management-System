import { Component, ViewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { Appointment } from 'src/app/demo/model/root';
import { AppointmentService } from 'src/app/demo/service/appointment.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.scss'
})
export class AppointmentListComponent {
  @ViewChild('dt') table: Table;
  appointments: Appointment[] = []; 
  totalRecords: number = 0;
  rows: number = 10;
  skip: number = 0;
  loading: boolean = false;


  constructor(
    private appointmentService: AppointmentService,
    private router: Router,
    private confirmationService: ConfirmationService, 
    private messageService: MessageService,
    private spinner: SpinnerService ,
    private title:Title
  ) {
    this.title.setTitle('Appointments');
  }

  ngOnInit(): void {
    this.getAppointments(this.skip, this.rows);
  }

applyGlobalFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.table.filterGlobal(filterValue, 'contains');
}
onPageChange(event: any) {
  const skip = event.first; 
  const rows = event.rows;
  this.getAppointments(skip, rows);
}

  getAppointments(skip: number, limit: number) {
    this.loading = true;
    this.spinner.show();
    this.appointmentService.getAppointments(skip, limit) 
      .subscribe({
        next: (
          response: {
            data: Appointment[];
            meta: { total: number; skip: number; limit: number; totalPages: number };
          }
        ) => {
        this.appointments = response.data;
        this.totalRecords = response.meta.total;
        this.skip = response.meta.skip;
        this.rows = response.meta.limit;
        this.spinner.hide();
        this.loading = false;
        },
        error: (error) => {
          console.error('Error fetching appointments:', error);
          this.spinner.hide();
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to fetch appointments.',
          });
        }
      });
  }

  viewAppointment(appointmentId: string) {
    this.router.navigate(['/appointments', appointmentId]); 
  }
  getStatusSeverity(status: string): string {
    switch (status.toLowerCase()) {
      case 'scheduled':
        return 'info';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'danger';
      default:
        return 'warning';
    }
  }

  confirmDeleteAppointment(appointmentId: string) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this appointment?',
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.deleteAppointment(appointmentId);
      }
    });
  }

  deleteAppointment(appointmentId: string) {
    this.appointmentService.deleteAppointment(appointmentId) 
      .subscribe({
        next: () => {
          this.messageService.add({ 
            severity: 'success', 
            summary: 'Success', 
            detail: 'Appointment deleted successfully!' 
          });
          this.getAppointments(this.skip, this.rows);
        },
        error: (error) => {
          console.error('Error deleting appointment:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to delete appointment.'
          });
        }
      });
  }

}
