import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ConfirmationService, MessageService } from 'primeng/api';
import { UsersComponent } from './users/users.component';
import { SettingsComponent } from './settings/settings.component';
import { ProfileComponent } from '../profile/profile.component';
import { RolePrivilegesComponent } from './role-privileges/role-privileges.component';
import { RolesComponent } from './roles/roles.component';


@NgModule({
  declarations: [UsersComponent,SettingsComponent,ProfileComponent,RolesComponent,RolePrivilegesComponent],
  imports: [
    CommonModule,
    AdminRoutingModule,
    SharedModule
  ],
  providers: [MessageService,ConfirmationService]
})
export class AdminModule { }
