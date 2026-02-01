import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { SettingsComponent } from './settings/settings.component';
import { ProfileComponent } from '../profile/profile.component';
import { RolesComponent } from './roles/roles.component';
import { RolePrivilegesComponent } from './role-privileges/role-privileges.component';

const routes: Routes = [
  {
    path: 'users',
    component: UsersComponent
  },
  {
    path: 'settings',
    component: SettingsComponent
  },
  {
    path:'profile',
    component:ProfileComponent
  },
  {
    path:'roles',
    component:RolesComponent
  },
  {
    path:'role-privileges',
    component:RolePrivilegesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
