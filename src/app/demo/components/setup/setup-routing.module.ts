import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentComponent } from './payment/payment.component';

const routes: Routes = [
  {
    path: 'charges',
    loadChildren: () => import('./charge/charge.module').then(m => m.ChargeModule)
  },
  {
    path:'print',
    loadChildren: () => import('./print/print.module').then(m => m.PrintModule)
  },
  {
    path:'bed',
    loadChildren: () => import('./bed/bed.module').then(m => m.BedModule)
  },
  {
    path:'payment',
    component: PaymentComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SetupRoutingModule { }
