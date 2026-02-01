import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BedComponent } from './bed.component';
import { BedStatusComponent } from './bed-status/bed-status.component';
import { BedListComponent } from './bed-list/bed-list.component';
import { BedTypeComponent } from './bed-type/bed-type.component';
import { WardComponent } from './ward/ward.component';
import { FloorComponent } from './floor/floor.component';

const routes: Routes = [
  {
    path:'',
    component:BedComponent,
    children:[  
      {
        path:'status',
        component: BedStatusComponent
      },
      {
        path:'list',
        component: BedListComponent
      },
      {
        path:'type',
        component: BedTypeComponent
      },
      {
        path:'ward',
        component: WardComponent
      },
      {
        path:'floor',
        component: FloorComponent
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BedRoutingModule { }
