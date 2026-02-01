import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PatientService } from 'src/app/demo/service/patient.service';
import { DialogService } from 'primeng/dynamicdialog';
import { NewPatientDialogComponent } from './new-petient-dialog/new-petient-dialog.component'; // Import the dialog component
import { UserService } from 'src/app/demo/service/user.service';

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.scss',
  providers: [MessageService, ConfirmationService, DialogService] // Add DialogService
})
export class PatientFormComponent {
  appointmentForm!: FormGroup;
  patientForm!: FormGroup;
  editMode = false;
  patientId!: number;
  physicians: any[] = []; // Will hold the list of physicians

  genders = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Others', value: 'Others' }
  ];

  appointmentTypes: any[] = [
    { label: 'In', value: 'In' },
    { label: 'Out', value: 'Out' }
  ];

  appointmentStatuses: any[] = [
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Cancelled', value: 'Cancelled' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private patientService: PatientService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private userService: UserService,
    private dialogService: DialogService // Inject DialogService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
    this.fetchPhysicians(); // Fetch physicians on component initialization
  }

  initForm(): void {
    this.patientForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: [''],
      address: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      phoneNumber: ['', Validators.required],
      gender: ['', Validators.required],
      dateOfBirth: [null],
      age : [0],
      bloodGroup: [''],
      identificationMark: [''],
      email: ['', Validators.email],
      isActive: [true]
    });

    this.appointmentForm = this.fb.group({
      physicianId: ['', Validators.required],
      appointmentDate: [new Date(), Validators.required], // Default to current date
      weight: ['', Validators.required],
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

  checkEditMode(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editMode = true;
        this.patientId = +params['id'];
        this.getPatient(this.patientId);
      }
    });
  }

  getPatient(patientId: number): void {
    this.patientService.getPatientById(patientId)
      .subscribe({
        next: (patient) => {
          this.patientForm.patchValue(patient);
        },
        error: (err) => {
          console.error('Error fetching patient:', err);
          // Handle error (e.g., display an error message) 
        }
      });
  }

  onSubmit(): void {
    if (this.patientForm.invalid || this.appointmentForm.invalid) {
    this.patientForm.markAllAsTouched();
    this.appointmentForm.markAllAsTouched();
    return;
  }

    const phoneNumber = this.patientForm.get('phoneNumber').value;

    this.patientService.getPatientByPhoneNumber(phoneNumber)
      .subscribe({
        next: (existingPatient:any) => {
          if (existingPatient && existingPatient.length > 0 && !this.editMode) {
            this.showNewPatientDialog(existingPatient);
          } else {
            if (this.editMode) {
              this.updatePatient();
            } else {
              this.createPatient();
            }
          }
        },
        error: (err) => {
          console.error('Error checking for existing patient:', err);
          // Handle error appropriately
        }
      });
  }

  createPatient(): void {
    let data = this.patientForm.value
    data.appointments = [this.appointmentForm.value]
    this.patientService.createPatient(data)
      .subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Patient created successfully!' });
          this.router.navigate(['/patients']);
        },
        error: (err) => {
          console.error('Error creating patient:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to create patient.' });
        }
      });
  }

  updatePatient(): void {
    this.patientService.updatePatient(this.patientId, this.patientForm.value)
      .subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Patient updated successfully!' });
          this.router.navigate(['/patients']); 
        },
        error: (err) => {
          console.error('Error updating patient:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to update patient.' });
        }
      });
  }

  onDelete(): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this patient? This action cannot be undone.',
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.patientService.deletePatientById(this.patientId)
          .subscribe({
            next: () => {
              this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Patient deleted successfully!' });
              this.router.navigate(['/patients']);
            },
            error: (err) => {
              console.error('Error deleting patient:', err);
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete patient.' });
            }
          });
      }
    });
  }

  showNewPatientDialog(patient:any): void {
    const ref = this.dialogService.open(NewPatientDialogComponent, {
      header: 'Patient Check',
      width: '50%',
      data: { patient:patient}, // Pass the phone number
      baseZIndex: 10000 // Increase z-index to make it appear above other modals
    });

    ref.onClose.subscribe((result) => {
      if (result) {
        this.createPatient();
        this.router.navigate([`/patient/add/${result.id}`]);
      }else{
        this.createPatient();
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
}