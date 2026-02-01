import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { BeforeOrAfterFood, productTypes, Timing } from 'src/app/shared/const';
import { AppointmentService } from 'src/app/demo/service/appointment.service';
import { ItemService } from 'src/app/demo/service/item.service';
import { PrescriptionService } from 'src/app/demo/service/prescription.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.scss'],
  providers: [MessageService, DialogService],
})
export class PrescriptionComponent implements OnInit {
  appointmentId!: string;
  appointment: any;
  products: any[] = [];
  filteredProducts: any[] = []; 
  prescriptionForm!: FormGroup;
  timings: any[];
  beforeOrAfterFoodOptions: any[];
  isAppointmentLoaded: boolean = false;
  activeIndex: number = 0;
  newMedication = this.fb.group({
    product: new FormControl(null)
  });
  appointmentForm: FormGroup;
  allergyOptions: any[] = [
    { label: 'Food', value: 'Food' },
    { label: 'Drug', value: 'Drug' },
    { label: 'Blood', value: 'Blood' },
    { label: 'Unknown', value: 'Unknown' }
  ];
  responseOptions: any[] = [
    { label: 'Alert', value: 'Alert' },
    { label: 'Responding to Verbal Stimuli', value: 'Responding to Verbal Stimuli' },
    { label: 'Responds to Pain', value: 'Responds to Pain' },
    { label: 'Unresponsive', value: 'Unresponsive' }
  ];
  triageOptions: any[] = [
    { label: '1', value: 1 },
                { label: '2', value: 2 },
                { label: '3', value: 3 }
  ];
  patientId: number;
  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private spinner: NgxSpinnerService,
    private prescriptionService: PrescriptionService,
    private item: ItemService,
    private toaster: ToasterService,
  ) {
    this.timings = Object.keys(Timing).map((key) => ({
      label: key,
      value: Timing[key],
    }));
    this.beforeOrAfterFoodOptions = Object.keys(BeforeOrAfterFood).map(
      (key) => ({
        label: key,
        value: BeforeOrAfterFood[key],
      })
    );
  }

  ngOnInit() {
    this.initForm();
    this.route.params.subscribe((params) => {
      this.appointmentId = params['id'];
      this.fetchProducts();
    });
    this.initPrescriptionForm();
  }
  initForm() {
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
onFrequencyChange(medicationControl: FormGroup) {
  if( medicationControl.get('productId').value == null){
    this.toaster.warn("Please select a product first.")
    return
  }
  if(medicationControl.get('productId').value.productType != productTypes[0]){
    return
  }
  const frequency = medicationControl.get('timing').value.length; // Frequency based on selected timings
  const quantity = medicationControl.get('quantity').value; // Current quantity
  const days = medicationControl.get('days').value; // Current number of days

  if (frequency && days) {
    const newQuantity = frequency * days;
    medicationControl.get('quantity').setValue(newQuantity);
  } else if (frequency && quantity) {
    const newDays = Math.floor(quantity / frequency);
    medicationControl.get('days').setValue(newDays);
  }
}

  calculateDays(medicationControl: FormGroup) {
    if( medicationControl.get('productId').value == null){
      this.toaster.warn("Please select a product first.")
      return
    }
    if(medicationControl.get('productId').value.productType == productTypes[1]){
      return
    }
    const frequency = medicationControl.get('timing').value.length;
    const quantity = medicationControl.get('quantity').value;

    if (frequency && quantity) {
      const days = Math.floor(quantity / frequency);
      medicationControl.get('days').setValue(days);
    }
  }

  calculateQuantity(medicationControl: FormGroup) {
    if( medicationControl.get('productId').value == null){
      this.toaster.warn("Please select a product first.")
      return
    }
    if(medicationControl.get('productId').value.productType == productTypes[1]){
      return
    }
    const frequency = medicationControl.get('timing').value.length;
    const days = medicationControl.get('days').value;

    if (frequency && days) {
      const quantity = frequency * days;
      medicationControl.get('quantity').setValue(quantity);
    }
  }

  fetchAppointment() {
    this.spinner.show();
    this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
      next: (appointment: any) => {
        this.appointment = appointment;
        this.patientId = appointment.patientId;
        this.isAppointmentLoaded = true;
        this.appointmentForm.patchValue(appointment)
        this.initPrescriptionForm();
        this.spinner.hide();
      },
      error: (error) => {
        this.toaster.error("Could not fetch appointment details.")
        this.spinner.hide();
      },
    });
  }

  fetchProducts() {
    this.spinner.show();
    this.item.getProduct().subscribe({
      next: (products: any) => {
        this.spinner.hide();
        this.products = products;
        this.filteredProducts = this.products;
        this.fetchAppointment();
      },
      error: (error) => {
        this.toaster.error("Could not fetch products.")
        this.spinner.hide();
      },
    });
  }

  filterProducts(event: any) {
    let query = event.query;
    this.filteredProducts = this.products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) || product.pharmaName.toLowerCase().includes(query.toLowerCase()) || product.brand.toLowerCase().includes(query.toLowerCase())
    );
  }

  initPrescriptionForm() {
    this.prescriptionForm = this.fb.group({
      notes: [ this.appointment?.Prescription?.notes ||''],
      presentMedicalHistory : [this.appointment?.Prescription?.presentMedicalHistory || ''],
      diagnosis : [this.appointment?.Prescription?.diagnosis || ''],
      medication: this.fb.array(
        this.loadMedicationsFromAppointment() || []
      ),
      newMedication: this.newMedication // Add newMedication to the form group
    });
  }

  loadMedicationsFromAppointment(): FormGroup[] {
    if (this.appointment?.Prescription?.medication) {
      return this.appointment.Prescription.medication.map((med: any) =>
        this.createMedicationFormGroup(med)
      );
    }
    return [];
  }

  createMedicationFormGroup(med?: any): FormGroup {
    return this.fb.group({
      productId: [this.products.find(x=>x.id == med.productId) || '', Validators.required],
      dose: [med?.dose || '', Validators.required],
      timing: [med?.timing || [], Validators.required],
      beforeOrAfterFood: [
        med?.beforeOrAfterFood || BeforeOrAfterFood.AFTER,
        Validators.required,
      ],
      quantity: [med?.quantity || 1, Validators.required],
      days: [med?.days || ''],
    });
  }

  get medications(): FormArray {
    return this.prescriptionForm.get('medication') as FormArray;
  }

  addMedication() {
    const newMedicationGroup = this.createMedicationFormGroup({
      productId: '',
      dose: '', 
      timing: [], 
      beforeOrAfterFood: BeforeOrAfterFood.AFTER, 
      quantity: 1, 
      days: '' 
    });
  
    this.medications.push(newMedicationGroup);
    this.newMedication.reset(); // Clear the autocomplete field
  }

  deleteMedication(index: number) {
    this.medications.removeAt(index);
  }

  getProductById(productId: number): any | undefined {
    return this.products.find((product) => product.id === productId);
  }

  onSubmit() {
    if ( this.prescriptionForm.invalid ) {
      this.toaster.warn("Please fill all required fields.");
      return
    }

    const prescriptionData = this.prescriptionForm.getRawValue();
    if (prescriptionData.medication.length != 0) {
      prescriptionData.medication.forEach((med: any) => {
        med.product = this.getProductById(med.productId);
      });
    }

    this.createPrescription(prescriptionData);

  }

  createPrescription(prescriptionData: any) {
    const newPrescription = {
      appointmentId: +this.appointmentId,
      createdDate: new Date(),
      medication: prescriptionData.medication.map((med: any) => ({
        productId: med.productId.id,
        dose: med.dose,
        timing: med.timing,
        beforeOrAfterFood: med.beforeOrAfterFood,
        quantity: med.quantity,
        days: med.days,
      })),
      notes: prescriptionData.notes,
      presentMedicalHistory: prescriptionData.presentMedicalHistory,
      diagnosis: prescriptionData.diagnosis
    };

    this.appointmentService.createPrescription(newPrescription).subscribe({
      next: (createdPrescription) => {
        this.toaster.success('Prescription created!')
        this.prescriptionForm.markAsPristine();
      },
      error: (error) => {
        this.toaster.error('Could not create prescription.')
      },
    });
  }
  printPrescription(prescription?: any) {
    this.prescriptionService.getPrintTemplate(prescription.id).subscribe((res:any)=>{
      this.prescriptionService.openPrint(res);
    });
  }
  saveInfo(){
    this.spinner.show();
    let {patientId, physicianId, ...data} = this.appointmentForm.value
    this.appointmentService.updateAppointment(this.appointmentForm.value.patientId,this.appointmentForm.value.physicianId ,this.appointmentId,data) 
      .subscribe({
        next: (data:any) => {
          this.appointment.bp = data.bp;
          this.appointment.heartRate = data.heartRate;
          this.appointment.sp02 = data.sp02;
          this.appointment.respiratoryRate = data.respiratoryRate;
          this.appointment.gcs = data.gcs;
          this.appointment.weight = data.weight;
          this.appointment.temperature = data.temperature;
          this.appointment.allergy = data.allergy;
          this.appointment.allergyDetails = data.allergyDetails;
          this.spinner.hide();
          this.toaster.success("Appointment updated successfully!")
        },
        error: (error) => {
          this.toaster.error("Failed to update appointment.")
          this.spinner.hide();
        }
      });
  }
  onProductSelect(event:any,medication : FormGroup){
    medication.get('dose').setValue(event.value.dosage);
  }
  resetForm(){
    this.appointmentForm.reset();
  }
}