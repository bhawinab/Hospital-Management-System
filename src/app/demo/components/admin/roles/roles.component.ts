import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { RoleService } from 'src/app/demo/service/role.service';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.scss'
})
export class RolesComponent {

  roles: any[] = [
    { id: 'ADMIN', name: 'ADMIN' },
    { id: 'PHYSICIAN', name: 'PHYSICIAN' },
    { id: 'STAFF', name: 'STAFF' }
  ];

  roleDialogVisible: boolean = false;
  editMode: boolean = false;
  roleForm: FormGroup;

  constructor(
    private roleService: RoleService
  ) {

  }

  ngOnInit(): void {
    this.fetchRoles();
  }

  fetchRoles(): void {
    this.roleService.findAll().subscribe({
      next: (roles:any) => {
        this.roles = roles
      },
      error: (err) => {
        console.error('Failed to fetch roles:', err);
      },
    });
  }

}
