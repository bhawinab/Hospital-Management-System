// profile.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { UserProfile, UserService } from '../../service/user.service';
import { ActivatedRoute } from '@angular/router';

interface Department {
  name: string;
  code: string;
}


@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  providers: [MessageService]
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  departments: Department[];
  uploadedFiles: any[] = [];
  loading: boolean = false;
  canEdit: boolean = true;
  editMode: boolean = false;
  profile!: UserProfile;
  isLoading = true;
  userId: number;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private userService: UserService,
    private route: ActivatedRoute
  ) {
    this.departments = [
      { name: 'Cardiology', code: 'CARD' },
      { name: 'Neurology', code: 'NEUR' },
      { name: 'Emergency', code: 'EMER' },
      { name: 'Pediatrics', code: 'PEDI' },
      { name: 'Administration', code: 'ADMN' },
    ];
  }

  ngOnInit(): void {
    this.userId = +this.route.snapshot.params['id']; // Convert to number
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.userService.getProfile(this.userId).subscribe({
      next: (data:any) => {
        this.profile = data;
        this.initForm(data);
        this.isLoading = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load profile',
        });
        this.isLoading = false;
      },
    });
  }

  initForm(profile: UserProfile): void {
    this.profileForm = this.fb.group({
      name: [profile.name || '', Validators.required],
      email: [profile.email || '', [Validators.required, Validators.email]],
      phone: [profile.phone || '', Validators.required],
      specialization: [profile.specialization || ''],
      qualification: [profile.qualification || ''],
      experience: [profile.experience || 0, Validators.required],
      department: [profile.department || '', Validators.required],
      licenseNumber: [profile.licenseNumber || '', Validators.required],
      theme: [profile.theme || ''],
      bio: [profile.bio || ''],
      address: [profile.address || '', Validators.required],
      profileImage: [profile.profileImage || ''],
    });
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    if (!this.editMode) {
      this.loadProfile(); // Reset to original data when canceling edit
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Please fill all required fields',
      });
      Object.keys(this.profileForm.controls).forEach((key) => {
        const control = this.profileForm.get(key);
        if (control?.invalid) {
          control.markAsTouched();
        }
      });
      return;
    }

    this.loading = true;
    this.userService.updateProfile(this.userId, this.profileForm.value).subscribe({
      next: (updatedProfile:any) => {
        this.profile = updatedProfile;
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Profile updated successfully',
        });
        this.loading = false;
        this.editMode = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to update profile',
        });
        this.loading = false;
      },
    });
  }

  onUpload(event: any): void {
    for (let file of event.files) {
      this.uploadedFiles.push(file);
    }
    // this.messageService.add({
    //   severity: 'info',
    //   summary: 'Success',
    //   detail: 'File uploaded',
    // });
    //Show under development message and refresh the page
    this.messageService.add({
      severity: 'info',
      summary: 'Under Development',
      detail: 'This feature is under development',
    });
  }
}