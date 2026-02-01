import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ChargeService } from 'src/app/demo/service/charge.service';
import { PrescriptionService } from 'src/app/demo/service/prescription.service';

@Component({
  selector: 'app-patient-charge-list',
  templateUrl: './patient-charge-list.component.html',
  styleUrls: ['./patient-charge-list.component.scss'],
  providers: [MessageService]
})
export class PatientChargeListComponent implements OnInit {
  charges: any[] = []; // List of charges for the patient/appointment
  chargeOptions: any[] = []; // Options for the charge dropdown
  displayAddChargeDialog = false; // Dialog visibility state
  chargeForm: FormGroup; // Form group for adding a charge
  @Input() appointmentId: number; 
  @Input() patientId: number; 

  constructor(
    private fb: FormBuilder,
    private chargeService: ChargeService,
    private messageService: MessageService,
    private prescriptionService : PrescriptionService
  ) {}

  ngOnInit() {
    // Initialize form with validation rules
    this.chargeForm = this.fb.group({
      chargeId: [null, Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]], // Default quantity 1
      amount: [null, Validators.required ],
      discount: [0], 
      totalAmount: [{ value: null, disabled: true }],
      standardCharge: [{ value: null, disabled: true }],
      category: [{ value: null, disabled: true }],
      unitType: [{ value: null, disabled: true }],
      description: [null] 
    });

    this.loadCharges();
    this.loadChargeOptions(); // Populate charge dropdown options
  }

  // Load all charges for a specific appointment
  loadCharges() {
    console.log('Loading charges for appointment:', this.appointmentId);
    
    this.chargeService.getChargesByAppointmentId(this.appointmentId).subscribe(
      (data:any) => {
        this.charges = data;
      },
      (error) => {
        console.error('Error loading charges:', error);
      }
    );
  }

  // Load charge options for the dropdown
  loadChargeOptions() {
    this.chargeService.getCharge().subscribe(
      (data: any) => {
        this.chargeOptions = data.map((charge) => ({
          label: charge.name,
          value: charge.id,
          standardCharge: charge.standardCharge,
          category: charge.category,
          unitType: charge.unitType,
        }));
      },
      (error) => {
        console.error('Error loading charge options:', error);
      }
    );
  }
  

  // Show the dialog to add a charge
  showAddChargeDialog() {
    this.displayAddChargeDialog = true;
  }

  // Close the add charge dialog
  closeAddChargeDialog() {
    this.displayAddChargeDialog = false;
    this.chargeForm.reset({
      quantity: 1,
      discount: 0,
    });
  }

  // Add a new charge
  addCharge() {
    if (this.chargeForm.valid) {
      console.log('Adding charge:', this.chargeForm.value);
      
      const newCharge = {
        chargeId: this.chargeForm.value.chargeId.value,
        quantity: this.chargeForm.value.quantity,
        amount: this.chargeForm.value.amount,
        discount: this.chargeForm.value.discount || 0,
        totalAmount: this.calculateTotalAmount(),
        unitTypeId: this.chargeForm.value.chargeId.unitType.id,
        description: this.chargeForm.value.description,
        patientId : this.patientId,
        appointmentId : Number( this.appointmentId ) 
      };
      console.log('New charge:', newCharge);
      
  
      this.chargeService.addCharge(this.appointmentId, newCharge).subscribe(
        () => {
          this.messageService.add({ severity: 'success', summary: 'Charge Added', detail: 'Charge added successfully' });
          this.loadCharges(); // Reload charges after addition
          this.closeAddChargeDialog();
        },
        (error) => {
          console.error('Error adding charge:', error);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to add charge' });
        }
      );
    }
  }

  printCharge() {
    this.chargeService.printCharges(this.appointmentId).subscribe(
      (data: any) => {
        console.log('Printing charges:', data);
        this.prescriptionService.openPrint(data);
      },
      (error) => {
        console.error('Error printing charges:', error);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to print charges' });
      }
    );
  }


  // Calculate total amount based on quantity, amount, and discount
  calculateTotalAmount(): number {
    const { quantity, amount, discount } = this.chargeForm.value;
    return (quantity * amount) - (discount || 0);
  }

  // Delete a charge
  deleteCharge(chargeId: number) {
    this.chargeService.deletePatientCharge(this.appointmentId, chargeId).subscribe(
      () => {
        this.messageService.add({ severity: 'success', summary: 'Charge Deleted', detail: 'Charge deleted successfully' });
        this.loadCharges(); // Reload charges after deletion
      },
      (error) => {
        console.error('Error deleting charge:', error);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete charge' });
      }
    );
  }
  onChargeSelected(event: any) {
    console.log('Charge selected:', event);
    const selectedChargeId = event.value.value;
    const selectedCharge = this.chargeOptions.find(charge => charge.value === selectedChargeId);
    
    if (selectedCharge) {
      console.log('Selected charge:', selectedCharge);
      this.chargeForm.patchValue({
        standardCharge: selectedCharge.standardCharge,
        amount: selectedCharge.standardCharge,  // Set the amount based on standard charge
        category: selectedCharge.category?.name,
        unitType: selectedCharge.unitType?.name,
        totalAmount: selectedCharge.standardCharge, // Set total amount to standard charge initially
      });
    }
  }
  onQuantityChange() {
    const quantity = this.chargeForm.get('quantity')?.value || 1;
    const standardCharge = this.chargeForm.get('amount')?.value || 0;
    const discount = this.chargeForm.get('discount')?.value || 0;

    const totalAmount = (quantity * standardCharge) - discount;

    this.chargeForm.patchValue({
      totalAmount: totalAmount
    });
  }
  
  onDiscountChange() {
    this.onQuantityChange(); // Recalculate total amount when discount changes
  }
  
  
  
}
