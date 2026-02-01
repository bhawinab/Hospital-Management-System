import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ConfirmationService, MessageService } from 'primeng/api';
import { SpinnerService } from 'src/app/demo/service/spinner.service';
import { UserService } from 'src/app/demo/service/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent {
  users: any[] = [];
  userDialog: boolean = false;
  selectedUser: any = null;
  submitted: boolean = false;
  roles: any[];

  user: any = {
    username: '',
    email: '',
    name: '',
    password: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
    roles: 'STAFF',
    isActive: true,
    qualifications: '',
    theme: '',
  };
  Role = {
    ADMIN: 'ADMIN',
    STAFF: 'STAFF',
    PHYSICIAN: 'PHYSICIAN',
  };

  constructor(
    private userService: UserService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private spinner: SpinnerService,
    private title:Title
  ) {
    this.title.setTitle('Users');
    this.roles = Object.keys(this.Role).map(key => {
      return {
        label: key,
        value: this.Role[key]
      };
    });
  }

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.spinner.show();
    this.userService.getAllUser().subscribe({
      next: (users: any) => {
        this.users = users;
        this.spinner.hide();
      },
      error: (error) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not fetch users' });
        console.error('Error fetching users:', error);
      }
    });
  }

  openNewUserDialog(): void {
    this.user = {
      username: '',
      email: '',
      name: '',
      password: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      roles: 'STAFF',
      isActive: true,
      qualifications: '',
      theme: '',
    };
    this.submitted = false;
    this.userDialog = true;
  }

  editUser(user: any): void {
    this.user = { ...user };
    this.userDialog = true;
  }

  saveUser(): void {
    this.submitted = true;

    if (this.user.username.trim() && this.user.email.trim()) {
      if (this.user.id) {
        let { id, ...data } = this.user;
        this.userService.updateUser(id, data).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'User Updated', life: 3000 });
            this.fetchUsers();
            this.userDialog = false;
          },
          error: (error) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not update user' });
            console.error('Error updating user:', error);
          }
        });
      } else {
        this.userService.createUser(this.user).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'User Created', life: 3000 });
            this.fetchUsers();
            this.userDialog = false;
          },
          error: (error) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not create user' });
            console.error('Error creating user:', error);
          }
        });
      }
    }
  }

  confirmDeleteUser(user: any): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete ' + user.username + '?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.deleteUser(user);
      }
    });
  }

  deleteUser(user: any): void {
    this.userService.deleteUser(user.id).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.id !== user.id);
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'User Deleted', life: 3000 });
      },
      error: (error) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not delete user' });
        console.error('Error deleting user:', error);
      }
    });
  }

  hideDialog(): void {
    this.submitted = false;
    this.userDialog = false;
  }
}
