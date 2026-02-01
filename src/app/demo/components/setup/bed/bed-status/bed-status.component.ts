import { Component } from '@angular/core';
import { SelectItem } from 'primeng/api';
import { BedService } from 'src/app/demo/service/bed.service';
interface BedData {
  id: number;
  bedNumber: string;
  bedType: {
    id: number;
    type: string;
    description?: string;
  };
  ward: {
    id: number;
    name: string;
    description?: string;
    floorId: number;
  };
  isOccupied: boolean;
  patientId?: number | null;
}

@Component({
  selector: 'app-bed-status',
  templateUrl: './bed-status.component.html',
  styleUrl: './bed-status.component.scss'
})
export class BedStatusComponent {
  beds: BedData[] = [];
  groupedBeds: { [key: string]: BedData[] } = {};
  selectedBed: BedData | null = null;
  displayBedDialog: boolean = false;

  totalBeds: number = 0;
  occupiedBeds: number = 0;
  availableBeds: number = 0;
  occupancyRate: number = 0;

  groupByOptions: SelectItem[] = [
    { label: 'Ward', value: 'ward.name' },
    { label: 'Type', value: 'bedType.type' }
  ];

  viewOptions: SelectItem[] = [
    { label: 'Grid', value: 'grid', icon: 'pi pi-th-large' },
    { label: 'Table', value: 'table', icon: 'pi pi-table' }
  ];

  selectedGrouping: string = 'ward.name';
  selectedView: string = 'grid';

  constructor(private bedService: BedService) {}

  ngOnInit() {
    this.loadBeds();
  }

  async loadBeds() {
    try {
      await this.bedService.getBed().subscribe((res: any) => {
        this.beds = res;
        this.calculateStats();
       this.groupBeds();
      }
    );
      
    } catch (error) {
      console.error('Error loading beds:', error);
    }
  }

  calculateStats() {
    this.totalBeds = this.beds.length;
    this.occupiedBeds = this.beds.filter(bed => bed.isOccupied).length;
    this.availableBeds = this.totalBeds - this.occupiedBeds;
    this.occupancyRate = Math.round((this.occupiedBeds / this.totalBeds) * 100);
  }

  groupBeds() {
    const groupKey = this.selectedGrouping;
    this.groupedBeds = this.beds.reduce((groups, bed) => {
      // Use nested property access
      const key = this.getNestedProperty(bed, groupKey);
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(bed);
      return groups;
    }, {});
  }

  // Helper method to access nested properties
  getNestedProperty(obj: any, path: string): string {
    return path.split('.').reduce((o, key) => o && o[key], obj);
  }

  onGroupingChange() {
    this.groupBeds();
  }

  showBedDetails(bed: BedData) {
    this.selectedBed = bed;
    this.displayBedDialog = true;
  }
  onViewChange() {
    // Additional view-specific logic if needed
  }

}
