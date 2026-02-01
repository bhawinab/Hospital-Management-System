import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChargeRoutingModule } from './charge-routing.module';
import { ChargeComponent } from './charge.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChargeListComponent } from './charge-list/charge-list.component';
import { ChargeCategoryComponent } from './charge-category/charge-category.component';
import { UnitTypeComponent } from './unit-type/unit-type.component';


@NgModule({
  declarations: [
    ChargeComponent,
    ChargeListComponent,
    ChargeCategoryComponent ,
    UnitTypeComponent
  ],
  imports: [
    CommonModule,
    ChargeRoutingModule,
    SharedModule
  ]
})
export class ChargeModule { }
