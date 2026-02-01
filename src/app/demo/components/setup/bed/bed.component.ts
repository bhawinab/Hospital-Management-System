import { Component } from '@angular/core';

@Component({
  selector: 'app-bed',
  templateUrl: './bed.component.html',
  styleUrl: './bed.component.scss'
})
export class BedComponent {
  menuItems: any[] = [];
  constructor() { }

  ngOnInit(): void {
    this.menuItems = [
      { label: 'Bed Status', icon: 'material-icon ward' ,route : 'status' },
      { label: 'Bed', icon: 'pi pi-fw pi-cog', route : 'list' },
      { label: 'Bed Type', icon: 'pi pi-fw pi-sitemap', route : 'type' },
      { label: 'Ward', icon: 'pi pi-fw pi-tags', route : 'ward' },
      { label: 'Floor', icon: 'pi pi-fw pi-tags', route : 'floor' },

    ];
  }

}
