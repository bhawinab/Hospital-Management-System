import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Appointment } from 'src/app/demo/model/root';
import { AppointmentService } from 'src/app/demo/service/appointment.service';
import { PatientService } from 'src/app/demo/service/patient.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';
import { UserService } from 'src/app/demo/service/user.service';


@Component({
  selector: 'app-appointment-form',
  templateUrl: './appointment-form.component.html',
  styleUrl: './appointment-form.component.scss'
})
export class AppointmentFormComponent {
  appointmentForm!: FormGroup;
  editMode = false;
  appointmentId!: string;

  patients: any[] = []; // Will hold the list of patients
  physicians: any[] = []; // Will hold the list of physicians
  appointmentTypes: any[] = [
    { label: 'In', value: 'In' },
    { label: 'Out', value: 'Out' }
  ];
  appointmentStatuses: any[] = [
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Cancelled', value: 'Cancelled' }
  ];
  filteredPatient: any[];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private userService: UserService,
    private messageService: MessageService,
    private spinner:SpinnerService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fetchPatients(); // Fetch patients on component initialization
    this.fetchPhysicians(); // Fetch physicians on component initialization
  }

  initForm(): void {
    this.appointmentForm = this.fb.group({
      patientId: ['', Validators.required],
      physicianId: ['', Validators.required],
      appointmentDate: [new Date(), Validators.required], // Default to current date
      weight: [0, Validators.required],
      mlc: [''],
      broughtBy: [''],
      initialResponse: [''],
      triage: [0],
      gcs: [''],
      bp: [''],
      heartRate: [''],
      sp02: [''],
      respiratoryRate: [''],
      temperature: [''],
      grbs: [''],
      allergy: [''],
      allergyDetails: [''],
      type: ['In', Validators.required], // Default value can be set here
      status: ['Pending', Validators.required], // Default value can be set here
    });
  }

  fetchPatients(): void {
    this.spinner.show();
    this.patientService.getPatients()
      .subscribe({
        next: (patients:any) => {
          this.patients = patients;
          this.filteredPatient = patients;
          this.checkEditMode()
          this.spinner.hide();
        },
        error: (error) => {
          console.error('Error fetching patients:', error);
          // Handle error appropriately (e.g., display an error message)
        }
      });
  }

  fetchPhysicians(): void {
    this.userService.getAllUser('PHYSICIAN') // Assuming you have a method to fetch users by role
      .subscribe({
        next: (physicians:any) => {
          this.physicians = physicians; 
        },
        error: (error) => {
          console.error('Error fetching physicians:', error);
          // Handle error appropriately
        }
      });
  }
  filterPatient(event: any) {
    let filtered: any[] = [];
    let query = event.query;
    for(let i = 0; i < this.patients.length; i++) {
        let patient = this.patients[i];
        if (patient.firstName.toLowerCase().indexOf(query.toLowerCase()) == 0 || patient.lastName.toLowerCase().indexOf(query.toLowerCase()) == 0 || patient.phoneNumber.toLowerCase().indexOf(query.toLowerCase()) == 0){
            filtered.push(patient);
        }
    }
    this.filteredPatient = filtered;
  }

  checkEditMode() {
    this.route.params.subscribe(params => {
     
      if (params['mode'] === 'edit' && params['id']) {
        this.editMode = true;
        this.appointmentId = params['id'];
        this.getAppointment(this.appointmentId);
      }else if (params['id']) {
        let patient = this.patients.find(p => p.id === +params['id']);
        this.appointmentForm.get('patientId')?.setValue(patient);
      }
    });
  }

  getAppointment(id: string) {
    this.appointmentService.getAppointmentById(id) 
      .subscribe({
        next: (appointment: Appointment) => {
          this.appointmentForm.patchValue(appointment); 
          this.appointmentForm.get('appointmentDate')?.setValue(new Date(appointment.appointmentDate))
          this.appointmentForm.get('patientId')?.setValue(this.patients.find(p => p.id === appointment.patientId));
        },
        error: (error) => {
          console.error('Error fetching appointment:', error);
        }
      });
  }

  onSubmit() {
    if (this.appointmentForm.invalid) {
      return; 
    }

    if (this.editMode) {
      this.updateAppointment();
    } else {
      this.createAppointment();
    }
  }
  createNewPatient(){
    this.router.navigate(['/patients/new']);
  }

  createAppointment() {
    this.spinner.show();
    let payload = this.appointmentForm.value;
    payload.patientId = payload.patientId.id;
    this.appointmentService.createAppointment(payload) 
      .subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Appointment scheduled successfully!'
          });
          this.spinner.hide();
          this.router.navigate(['/appointments']); 
        },
        error: (error) => {
          console.error('Error creating appointment:', error);
          this.spinner.hide();
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to schedule appointment.'
          });
        }
      });
  }

  updateAppointment() {
    this.spinner.show();
    let payload  = { ...this.appointmentForm.value};
    delete payload.patientId;
    delete payload.physicianId;
    this.appointmentService.updateAppointment(this.appointmentForm.value.patientId.id,this.appointmentForm.value.physicianId,this.appointmentId, payload) 
      .subscribe({
        next: () => {
          this.spinner.hide();
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Appointment updated successfully!'
          });
          this.router.navigate(['/appointments']);
        },
        error: (error) => {
          console.error('Error updating appointment:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to update appointment.'
          });
          this.spinner.hide();
        }
      });
  }

}
