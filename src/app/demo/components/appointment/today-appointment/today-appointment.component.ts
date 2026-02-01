import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AppointmentService } from 'src/app/demo/service/appointment.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';

@Component({
  selector: 'app-today-appointment',
  templateUrl: './today-appointment.component.html',
  styleUrl: './today-appointment.component.scss'
})
export class TodayAppointmentComponent {
  todaysAppointments: any[] = [];
  maxAppointmentCount : number ;
  //nextAppointment: any = null; 
  nextAppointment: any 
  // = {
  //   id: 101,
  //   patient: {
  //     firstName: "Alice",
  //     lastName: "Johnson"
  //   },
  //   physician: { 
  //     firstName: "Dr. Emily",
  //     lastName: "Smith"
  //   },
  //   appointmentDate: new Date(new Date().setMinutes(new Date().getMinutes() + 15)), // Set 15 minutes from now
  //   durationMinutes: 30,
  //   type: "In", 
  //   status: "Pending",
  //   notes : "Patient has a history of hypertension. Monitor blood pressure closely."
  // };


  constructor(
    private appointmentService: AppointmentService,
    private router: Router,
    private spinner: SpinnerService,
    private title:Title
  ) {
    this.title.setTitle('Today\'s Appointments');
  }

  ngOnInit(): void {
    this.fetchTodaysAppointments();
  }

  fetchTodaysAppointments() {
    this.spinner.show();
    this.appointmentService.getTodaysAppointments() // You'll need to implement this method
      .subscribe({
        next: (appointments:any) => {
          this.todaysAppointments = appointments;
          this.maxAppointmentCount = appointments.length;
         this.findNextAppointment(); 
          this.spinner.hide();
        },
        error: (error) => {
          console.error(error);
          this.spinner.hide();
        }
      });
  }

  findNextAppointment() {
    // Find the next upcoming appointment 
    const now = new Date();
    this.nextAppointment = this.todaysAppointments[0]
  }

  viewAppointment(appointmentId: number) {
    this.router.navigate(['/appointments', appointmentId]);
  }

  startConsultation(appointmentId: number) {
    this.router.navigate(['/appointments', appointmentId]);
  }
  goToNextAppointment() {
    this.nextAppointment = this.todaysAppointments.find(appointment => appointment.id === this.nextAppointment.id + 1 < this.maxAppointmentCount ? this.nextAppointment.id + 1 : 0);
  }
  goToPreviousAppointment() {
    this.nextAppointment = this.todaysAppointments.find(appointment => appointment.id === this.nextAppointment.id - 1 > 0 ? this.nextAppointment.id - 1 : this.maxAppointmentCount);
  }


}
