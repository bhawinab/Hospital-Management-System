import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChargeComponent } from './charge.component';
import { ChargeListComponent } from './charge-list/charge-list.component';
import { ChargeCategoryComponent } from './charge-category/charge-category.component';
import { UnitTypeComponent } from './unit-type/unit-type.component';

const routes: Routes = [
  {
    path:'',
    component: ChargeComponent,
    children:[
      {
        path:'list',
        component: ChargeListComponent
      },
      {
        path:'category',
        component: ChargeCategoryComponent
      },
      {
        path:'unit-type',
        component:UnitTypeComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChargeRoutingModule { }
