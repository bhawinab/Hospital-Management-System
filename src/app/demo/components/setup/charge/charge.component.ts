import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-charge',
  templateUrl: './charge.component.html',
  styleUrls: ['./charge.component.scss']
})
export class ChargeComponent implements OnInit {

  menuItems: any[] = [];
  constructor() { }

  ngOnInit(): void {
    this.menuItems = [
      { label: 'Charge list', icon: 'pi pi-fw pi-list' ,route : 'list' },
      { label: 'Charge Category', icon: 'pi pi-fw pi-cog', route : 'category' },
      // { label: 'Tax Category', icon: 'pi pi-fw pi-tags', route : 'tax' },
      { label: 'Unit Type', icon: 'pi pi-fw pi-sitemap', route : 'unit-type' }
    ];
  }
}
