import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { BedService } from 'src/app/demo/service/bed.service';
import { Ward } from '../ward/ward.component';
import { Patient } from 'src/app/demo/model/root';
interface BedType {
  id?: number;
  type?: string;
  description?: string;
}
interface Bed {
  id?: number;
  bedNumber?: string;
  bedTypeId?: number;
  bedType?: BedType;
  wardId?: number;
  ward?: Ward;
  isOccupied?: boolean;
  occupiedBy?: Patient;
  patientId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
@Component({
  selector: 'app-bed-list',
  templateUrl: './bed-list.component.html',
  styleUrl: './bed-list.component.scss'
})
export class BedListComponent {

  bedDialog: boolean = false;
  beds: Bed[] = [];
  bedTypes: BedType[] = [];
  wards: Ward[] = [];
  currentBed: Bed = {};
  selectedBeds: Bed[] = [];
  submitted: boolean = false;
  loading: boolean = false;

  constructor(
    private bedService: BedService,
    private bedTypeService: BedService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit() {
    this.loadBeds();
    this.loadBedTypes();
    this.loadWards();
  }

  loadBeds() {
    this.loading = true;
    this.bedService.getBed().subscribe({
      next: (data:any) => {
        this.beds = data;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load beds'
        });
      }
    });
  }

  loadBedTypes() {
    this.bedService.getBedType().subscribe({
      next: (data:any) => this.bedTypes = data,
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load bed types'
        });
      }
    });
  }

  loadWards() {
    this.bedService.getWard().subscribe({
      next: (data:any) => this.wards = data,
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load wards'
        });
      }
    });
  }

  openNewBedDialog() {
    this.currentBed = { isOccupied: false };
    this.submitted = false;
    this.bedDialog = true;
  }

  editBed(bed: Bed) {
    this.currentBed = { ...bed };
    this.bedDialog = true;
  }

  deleteBed(bed: Bed) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this bed?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.bedService.deleteBed(bed.id).subscribe({
          next: () => {
            this.loadBeds();
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Bed Deleted'
            });
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to delete bed'
            });
          }
        });
      }
    });
  }

  hideDialog() {
    this.bedDialog = false;
    this.submitted = false;
  }

  saveBed() {
    this.submitted = true;

    if (!this.currentBed.bedNumber?.trim() || !this.currentBed.bedTypeId || !this.currentBed.wardId) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Please fill in all required fields'
      });
      return;
    }

    if (this.currentBed.id) {
      this.bedService.updateBed(this.currentBed).subscribe({
        next: () => {
          this.loadBeds();
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Bed Updated'
          });
          this.bedDialog = false;
          this.currentBed = {};
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to update bed'
          });
        }
      });
    } else {
      this.bedService.saveBed(this.currentBed).subscribe({
        next: () => {
          this.loadBeds();
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Bed Created'
          });
          this.bedDialog = false;
          this.currentBed = {};
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to create bed'
          });
        }
      });
    }
  }

  onGlobalFilter(event: Event) {
    const table = event.target as HTMLInputElement;
    table.value = (event.target as HTMLInputElement).value;
  }

}
