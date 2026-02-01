import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientService } from 'src/app/demo/service/patient.service';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogComponent, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-patient-dialog',
  templateUrl: './new-petient-dialog.component.html',
  styleUrls: ['./new-petient-dialog.component.scss']
})
export class NewPatientDialogComponent implements OnInit {
  newPatientForm!: FormGroup;
  patient: any;

  genders = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Others', value: 'Others' }
  ];
  instance: DynamicDialogComponent | undefined;
  

  constructor(
    private fb: FormBuilder,
    private dialogRef: DynamicDialogRef,
    private patientService: PatientService,
    private messageService: MessageService,
    private dialogService: DialogService,
    private router: Router
  ) { 
    this.instance = this.dialogService.getInstance(this.dialogRef);
  }

  ngOnInit(): void {

    this.patient = this.instance.data.patient;
    this.initForm();
  }

  initForm(): void {
    
  }
  scheduleAppointment(patient:any){
    this.router.navigate([`/appointments/new/${patient.id}`]);
    this.dialogRef.close();

  }
  onSubmitCreate(){
    this.dialogRef.close(false);
  }

  onSubmitCreateSchedule(): void {
    this.dialogRef.close(true);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}