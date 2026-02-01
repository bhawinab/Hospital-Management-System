import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { LayoutService } from './service/app.layout.service';
import { MenuItem } from 'primeng/api';
import { AuthService } from '../demo/service/auth.service';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: MenuItem[] = [];
    modelMenu: any[] = [];

    constructor(public layoutService: LayoutService,private auth:AuthService) { }

    ngOnInit() {
        this.modelMenu = [
            {
              label: 'HOME',
              items:[
                {
                    label : 'Dashboard',
                    icon : 'pi pi-fw pi-home',
                    routerLink: ['/']
                }
              ]
            },

            {
              label: 'Patients',
              items:[
                {
                    label : 'Patient List',
                    icon : 'pi pi-fw pi-users',
                    routerLink: ['/patients']
                }
              ],
              privilege: 'UI.Menu.Patients'
              
            },
           
            {
              label: 'Appointments',
              items: [
                {
                  label: 'Appointment List',
                  icon: 'pi pi-fw pi-list',
                  routerLink: ['/appointments']
                },
                { 
                  label: 'Today\'s Appointments', 
                  icon: 'pi pi-fw pi-calendar-plus',
                  routerLink: ['/appointments/today'] 
                }
              ],
              privilege: 'UI.Menu.Appointments'
            },          
            {
              label: 'Pharmacy',
              items: [
                {
                  label: 'Inventory',
                  icon: 'pi pi-fw pi-box',
                  routerLink: ['/pharmacy/inventory']
                },
                {
                  label: 'Products',
                  icon: 'pi pi-fw pi-list',
                  routerLink: ['/pharmacy/products']
                },
                {
                  label: 'Transactions', 
                  icon: 'pi pi-fw pi-file',
                  routerLink: ['/pharmacy/transactions']
                },
              ],
              privilege: 'UI.Menu.Pharmacy'
            },
            {
              label: 'Admin', 
              items: [
                {
                  label: 'Users Management',
                  icon: 'pi pi-fw pi-users',
                  routerLink: ['/admin/users']
                },
                {
                  label: 'Settings',
                  icon: 'pi pi-fw pi-cog',
                  routerLink: ['/admin/settings']
                },
                {
                  label: 'Roles',
                  icon: 'pi pi-fw pi-lock',
                  routerLink: ['/admin/roles']
                },
                {
                  label: 'Role Privileges',
                  icon: 'pi pi-fw pi-lock-open',
                  routerLink: ['/admin/role-privileges']
                }
              ],
              privilege: 'UI.Menu.Admin'
            }, 
            {
              label: 'Setup',
              items:[
                {
                  label: 'Hospital Charges',
                  icon: 'pi pi-fw pi-money-bill',
                  routerLink: ['/setup/charges/list']
                },
                {
                  label : 'Bed Management',
                  icon : 'pi pi-fw pi-book',
                  routerLink: ['/setup/bed/list']
                },
                {
                  label: 'Print Templates',
                  icon: 'pi pi-fw pi-print',
                  routerLink: ['/setup/print']
                },
                {
                  label: 'Payment Config',
                  icon: 'pi pi-fw pi-at',
                  routerLink: ['/setup/payment']
                }
              ],
              privilege: 'UI.Menu.Setup'
            }
          ];
        this.model = this.getModelMenuFiltered();
    }

    getModelMenuFiltered() {
        return this.modelMenu.filter(item => {
            if (item.privilege) {
                return this.auth.isAllowed(item.privilege);
            }
            return true;
        });
    }

    

    
}
