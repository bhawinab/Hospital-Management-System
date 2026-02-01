import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ChargeService } from 'src/app/demo/service/charge.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';

interface Charge {
  id?: number;
  name: string;
  category: string;
  type: string;
  unitType: any;
  tax: number;
  standardCharge: number;
}

@Component({
  selector: 'app-charge-list',
  templateUrl: './charge-list.component.html',
  styleUrls: ['./charge-list.component.scss']
})
export class ChargeListComponent {
  charges: Charge[] = [];
  displayChargeDialog: boolean = false;
  chargeForm: FormGroup;
  isEditMode: boolean = false;
  globalFilter: string;
  categories: any[] = [];
  units: any[] = [];
  submitted: boolean = false;
  editMode: boolean = false; 

  constructor(private chargeService: ChargeService,private spinner:SpinnerService) {
    this.chargeForm = new FormGroup({
      id: new FormControl(''),
      name: new FormControl(''),
      category: new FormControl(''),
      unit: new FormControl(''),
      tax: new FormControl(''),
      standardCharge: new FormControl(''),
    });
  }

  ngOnInit() {
    this.getCharges();
    this.getCategories();
    this.getUnits();
  }

  getCharges() {
    this.spinner.show();
    this.chargeService.getCharge().subscribe((data: any) => {
      this.charges = data;
      this.spinner.hide();
    });
  }
  getCategories() {
    this.spinner.show();
    this.chargeService.getChargeCategory().subscribe((data: any) => {
      this.categories = data;
      this.spinner.hide();
    });
  }
  getUnits() {
    this.spinner.show();
    this.chargeService.getUnitType().subscribe((data: any) => {
      this.units = data;
      this.spinner.hide();
    });
  }

  openNewChargeDialog() {
    this.isEditMode = false;
    this.chargeForm.reset();
    this.displayChargeDialog = true;
  }

  editCharge(charge: Charge) {
    this.isEditMode = true;
    this.chargeForm.setValue({
      id: charge.id,
      name: charge.name,
      category: charge.category,
      unit: charge.unitType,
      tax: charge.tax,
      standardCharge: charge.standardCharge,
    });
    this.displayChargeDialog = true;
  }

  hideDialog() {
    this.displayChargeDialog = false;
  }

  saveCharge() {
    if (this.isEditMode) {
      let payload = {
        id: this.chargeForm.get('id').value,
        name: this.chargeForm.get('name').value,
        categoryId: this.chargeForm.get('category').value.id,
        unitTypeId: this.chargeForm.get('unit').value.id,
        tax: this.chargeForm.get('tax').value,
        standardCharge: this.chargeForm.get('standardCharge').value,
      }
      this.spinner.show();
      this.chargeService.updateCharge(payload.id , payload).subscribe(() => {
        this.spinner.hide();
        this.getCharges(); // Refresh the charges list
        this.hideDialog();  // Close the dialog
      });
    } else {
      let payload = {
        name: this.chargeForm.get('name').value,
        categoryId: this.chargeForm.get('category').value.id,
        unitTypeId: this.chargeForm.get('unit').value.id,
        tax: this.chargeForm.get('tax').value,
        standardCharge: this.chargeForm.get('standardCharge').value,
      }
      this.spinner.show();
      
      this.chargeService.createCharge(payload).subscribe(() => {
        this.spinner.hide();
        this.getCharges(); // Refresh the charges list
        this.hideDialog();  // Close the dialog
      });
    }
  }
}
