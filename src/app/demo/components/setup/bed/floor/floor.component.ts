import { Component } from '@angular/core';
import { BedService } from 'src/app/demo/service/bed.service';

@Component({
  selector: 'app-floor',
  templateUrl: './floor.component.html',
  styleUrl: './floor.component.scss'
})
export class FloorComponent {
  floors = [];
  displayNewFloorDialog = false;
  newFloor = {
    name: '',
    description: ''
  };
  constructor(private bedService: BedService) { }
  ngOnInit() {
    this.bedService.getFloor().subscribe((res: any) => {
      this.floors = res;
    });
  }
  showNewFloorDialog() {
    this.displayNewFloorDialog = true;
  }
  saveNewFloor() {
    this.bedService.saveFloor(this.newFloor).subscribe((res: any) => {
      this.floors.push(res);
      this.displayNewFloorDialog = false;
    });
  }
  hideDialog() {
    this.displayNewFloorDialog = false;
  }
  
}
