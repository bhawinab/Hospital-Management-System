import { Component } from '@angular/core';
import { ChargeService } from 'src/app/demo/service/charge.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';

@Component({
  selector: 'app-unit-type',
  templateUrl: './unit-type.component.html',
  styleUrl: './unit-type.component.scss'
})
export class UnitTypeComponent {
  unitTypes: any[];
  displayNewUnitTypeDialog: boolean = false;
  newUnitType: any;

  constructor(private chargeService: ChargeService,private spinner:SpinnerService) {
  }

  ngOnInit() {
    this.getUnitTypes();
  }
  getUnitTypes() {
    this.spinner.show();

   this.chargeService.getUnitType().subscribe((data: any) => {
      this.unitTypes = data;
      this.spinner.hide();
    }
    );
  }
  openNewUnitTypeDialog() {
    this.newUnitType = { name: '',description: '' };
    this.displayNewUnitTypeDialog = true;
  }

  hideDialog() {
    this.displayNewUnitTypeDialog = false;
  }

  saveNewUnitType() {
    this.spinner.show();
    if (this.newUnitType.id) {
      this.chargeService.updateUnitType(this.newUnitType.id,this.newUnitType).subscribe((data: any) => {
        this.getUnitTypes();
        this.displayNewUnitTypeDialog = false;
        this.spinner.hide();
      });
    }
    else {
      this.chargeService.createUnitType(this.newUnitType).subscribe((data: any) => {
        this.getUnitTypes();
        this.displayNewUnitTypeDialog = false;
        this.spinner.hide();
      });
    }
  }
  deleteUnitType(unitType: any) {
    this.chargeService.deleteUnitType(unitType.id).subscribe((data: any) => {
      this.getUnitTypes();
    });
  }
  editUnitType(unitType: any) {
    this.newUnitType = { ...unitType };
    this.displayNewUnitTypeDialog = true;
  }



}
