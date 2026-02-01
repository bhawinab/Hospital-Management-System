import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BedRoutingModule } from './bed-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { BedComponent } from './bed.component';
import { FloorComponent } from './floor/floor.component';
import { WardComponent } from './ward/ward.component';
import { BedTypeComponent } from './bed-type/bed-type.component';
import { BedListComponent } from './bed-list/bed-list.component';
import { BedStatusComponent } from './bed-status/bed-status.component';


@NgModule({
  declarations: [
    BedComponent,
    FloorComponent,
    WardComponent,
    BedTypeComponent,
    BedListComponent,
    BedStatusComponent
  ],
  imports: [
    CommonModule,
    BedRoutingModule,
    SharedModule
  ]
})
export class BedModule { }
