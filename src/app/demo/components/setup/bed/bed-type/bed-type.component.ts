import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { BedService } from 'src/app/demo/service/bed.service';
interface BedType {
  id?: number;
  type?: string;
  description?: string;
}

@Component({
  selector: 'app-bed-type',
  templateUrl: './bed-type.component.html',
  styleUrl: './bed-type.component.scss'
})
export class BedTypeComponent {

  bedTypeDialog: boolean = false;
  bedTypes: BedType[] = [];
  currentBedType: BedType = {};
  selectedBedTypes: BedType[] = [];
  submitted: boolean = false;
  loading: boolean = false;

  constructor(
    private bedTypeService: BedService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit() {
    this.loadBedTypes();
  }

  loadBedTypes() {
    this.loading = true;
    this.bedTypeService.getBedType().subscribe({
      next: (data:any) => {
        this.bedTypes = data;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load bed types'
        });
      }
    });
  }

  openNewBedTypeDialog() {
    this.currentBedType = {};
    this.submitted = false;
    this.bedTypeDialog = true;
  }

  editBedType(bedType: BedType) {
    this.currentBedType = { ...bedType };
    this.bedTypeDialog = true;
  }

  deleteBedType(bedType: BedType) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this bed type?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.bedTypeService.deleteBedType(bedType.id).subscribe({
          next: () => {
            this.loadBedTypes();
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Bed Type Deleted'
            });
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to delete bed type'
            });
          }
        });
      }
    });
  }

  hideDialog() {
    this.bedTypeDialog = false;
    this.submitted = false;
  }

  saveBedType() {
    this.submitted = true;

    if (!this.currentBedType.type?.trim()) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Type is required'
      });
      return;
    }

    if (this.currentBedType.id) {
      this.bedTypeService.updateBedType(this.currentBedType).subscribe({
        next: () => {
          this.loadBedTypes();
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Bed Type Updated'
          });
          this.bedTypeDialog = false;
          this.currentBedType = {};
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to update bed type'
          });
        }
      });
    } else {
      this.bedTypeService.saveBedType(this.currentBedType).subscribe({
        next: () => {
          this.loadBedTypes();
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Bed Type Created'
          });
          this.bedTypeDialog = false;
          this.currentBedType = {};
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to create bed type'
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
