import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { BedService } from 'src/app/demo/service/bed.service';
export interface Ward {
  id?: number;
  name?: string;
  description?: string;
  floorId?: number;
  floor?: Floor;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Floor {
  id?: number;
  name?: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
@Component({
  selector: 'app-ward',
  templateUrl: './ward.component.html',
  styleUrl: './ward.component.scss'
})
export class WardComponent {
  wards: Ward[] = [];
  floors: Floor[] = [];
  currentWard: Ward = {};
  wardDialog = false;
  loading = false;
  selectedWards: Ward[] = [];

  constructor(
    private bedService: BedService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loadWards();
    this.loadFloors();
  }

  loadWards() {
    this.loading = true;
    this.bedService.getWard().subscribe({
      next: (data:any) => {
        this.wards = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.messageService.add({
          severity: 'error', 
          summary: 'Error', 
          detail: 'Failed to load wards'
        });
      }
    });
  }

  loadFloors() {
    this.bedService.getFloor().subscribe({
      next: (data:any) => this.floors = data,
      error: () => this.messageService.add({
        severity: 'error', 
        summary: 'Error', 
        detail: 'Failed to load floors'
      })
    });
  }

  openNewWardDialog() {
    this.currentWard = {};
    this.wardDialog = true;
  }

  editWard(ward: Ward) {
    this.currentWard = {...ward};
    this.wardDialog = true;
  }

  hideDialog() {
    this.wardDialog = false;
  }

  saveWard() {
    if (!this.currentWard.name) {
      this.messageService.add({
        severity: 'warn', 
        summary: 'Warning', 
        detail: 'Ward name is required'
      });
      return;
    }

    if (this.currentWard.id) {
      this.bedService.updateWard(this.currentWard).subscribe({
        next: () => {
          this.loadWards();
          this.wardDialog = false;
          this.messageService.add({
            severity: 'success', 
            summary: 'Success', 
            detail: 'Ward Updated'
          });
        },
        error: () => this.messageService.add({
          severity: 'error', 
          summary: 'Error', 
          detail: 'Update Failed'
        })
      });
    } else {
      this.bedService.saveWard(this.currentWard).subscribe({
        next: () => {
          this.loadWards();
          this.wardDialog = false;
          this.messageService.add({
            severity: 'success', 
            summary: 'Success', 
            detail: 'Ward Created'
          });
        },
        error: () => this.messageService.add({
          severity: 'error', 
          summary: 'Error', 
          detail: 'Creation Failed'
        })
      });
    }
  }

  deleteWard(ward: Ward) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this ward?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.bedService.deleteWard(ward.id).subscribe({
          next: () => {
            this.loadWards();
            this.messageService.add({
              severity: 'success', 
              summary: 'Success', 
              detail: 'Ward Deleted'
            });
          },
          error: () => this.messageService.add({
            severity: 'error', 
            summary: 'Error', 
            detail: 'Deletion Failed'
          })
        });
      }
    });
  }

}
