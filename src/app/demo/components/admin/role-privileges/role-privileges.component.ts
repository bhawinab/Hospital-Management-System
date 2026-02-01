import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { RoleService } from 'src/app/demo/service/role.service';

@Component({
  selector: 'app-role-privileges',
  templateUrl: './role-privileges.component.html',
  styleUrl: './role-privileges.component.scss'
})
export class RolePrivilegesComponent {
  roles: any[] = [
    { id: 1, name: 'ADMIN', privileges: [] },
    { id: 2, name: 'PHYSICIAN', privileges: [] },
    { id: 3, name: 'STAFF', privileges: [] }
  ];

  privileges: any[] = [
    { id: 1, name: 'Create User', description: 'Can create new users' },
    { id: 2, name: 'Edit User', description: 'Can edit existing users' },
    { id: 3, name: 'Delete User', description: 'Can delete users' },
    { id: 4, name: 'View Reports', description: 'Can view system reports' },
    { id: 5, name: 'Manage Appointments', description: 'Can manage appointments' }
  ];

    selectedRole = null;
  availablePrivileges = [];

  constructor(private messageService: MessageService, private roleService:RoleService) {}

  ngOnInit(): void {
    // Fetch roles and privileges from the backend (e.g., using a service)
    this.fetchRoles();
    this.fetchPrivileges();
  }

  fetchRoles(): void {
    this.roleService.findAll().subscribe({
      next: (roles:any) => {
        this.roles = roles;
      },
      error: (err) => {
        console.error('Failed to fetch roles:', err);
      },
    });
  }

  fetchPrivileges(): void {
    this.roleService.getAllPrivileges().subscribe({
      next: (privileges:any) => {
        this.privileges = privileges;
        this.availablePrivileges = [...this.privileges];
      },
      error: (err) => {
        console.error('Failed to fetch privileges:', err);
      },
    });
  }

  onRoleChange(event: any): void {
    this.selectedRole = event.value;
    if (this.selectedRole) {
      this.roleService.getRolePrivileges(this.selectedRole.name).subscribe({
        next: (rolePrivileges:any) => {
          this.selectedRole.privileges = rolePrivileges.map(
            (rp: any) => rp.privilege
          );
          this.updateAvailablePrivileges();
        },
        error: (err) => {
          console.error('Failed to fetch role privileges:', err);
        },
      });
    }
  }

  updateAvailablePrivileges(): void {
    this.availablePrivileges = this.privileges.filter(
      (privilege) =>
        !this.selectedRole.privileges.some((p: any) => p.id === privilege.id)
    );
  }

  onPrivilegeAssigned(event: any): void {
    const assignedPrivileges = event.items;
    assignedPrivileges.forEach((privilege: any) => {
      const assignPrivilegeDto = {
        role: this.selectedRole.name,
        privilegeId: privilege.id,
      };
      this.roleService.saveRolePrivilege(assignPrivilegeDto).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: `Assigned ${privilege.name} to ${this.selectedRole.name}`,
          });
        },
        error: (err) => {
          console.error('Failed to assign privilege:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to assign ${privilege.name} to ${this.selectedRole.name}`,
          });
        },
      });
    });
  }

  onPrivilegeRemoved(event: any): void {
    const removedPrivileges = event.items;
    removedPrivileges.forEach((privilege: any) => {
      const removePrivilegeDto = {
        role: this.selectedRole.name,
        privilegeId: privilege.id,
      };
      this.roleService.deleteRolePrivilege(removePrivilegeDto).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'warn',
            summary: 'Removed',
            detail: `Removed ${privilege.name} from ${this.selectedRole.name}`,
          });
        },
        error: (err) => {
          console.error('Failed to remove privilege:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: `Failed to remove ${privilege.name} from ${this.selectedRole.name}`,
          });
        },
      });
    });
  }

}
