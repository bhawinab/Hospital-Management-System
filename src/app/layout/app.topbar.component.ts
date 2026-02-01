import { Component, ElementRef, ViewChild } from '@angular/core';
import { LayoutService } from "./service/app.layout.service";
import { AuthService } from '../demo/service/auth.service';
import { Router } from '@angular/router';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
    styles : [`.profile-dropdown {
        position: relative;
        display: inline-block;
    }
    
    .profile-dropdown-menu {
        position: absolute;
        top: 100%;
        right: 0;
        background-color: #fff;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        list-style: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        z-index: 1000;
    }
    
    .profile-dropdown-menu li {
        margin: 0.5rem 0;
    }
    
    .profile-dropdown-menu li button {
        background: none;
        border: none;
        color: #007bff;
        cursor: pointer;
        padding: 0;
        text-align: left;
    }
    
    .profile-dropdown-menu li button:hover {
        text-decoration: underline;
    }

    .profile-header {
        display: flex;
        align-items: center;
        padding-bottom: 1rem;
        border-bottom: 1px solid #e5e7eb;
    }

    .profile-info {
        flex: 1;
    }

    .name {
        font-size: 16px;
        font-weight: 500;
        color: #1f2937;
    }

    .email {
        font-size: 14px;
        color: #6b7280;
    }

    .profile-actions {
        padding-top: 1rem;
    }

    .profile-actions button {
        width: 100%;
        text-align: left;
        padding: 0.5rem 1rem;
        color: #1f2937;
        border-radius: 4px;
        transition: background-color 0.2s;
    }

    .profile-actions button:hover {
        background-color: #f3f4f6;
    }

    .profile-actions button i {
        margin-right: 0.5rem;
    }
    `]
})
export class AppTopBarComponent {

    isFullscreen: boolean = false;
    user = {
        name: 'John Doe', // Replace with dynamic data
        email: 'john.doe@example.com', // Replace with dynamic data
      };
    

      @ViewChild('profilePanel') profilePanel!: OverlayPanel;
    @ViewChild('menubutton') menuButton!: ElementRef;

    @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;

    @ViewChild('topbarmenu') menu!: ElementRef;

    constructor(public layoutService: LayoutService,private authService:AuthService,private router:Router) { }

    toggleFullscreen() {
        if (!this.isFullscreen) {
            this.openFullscreen();
        } else {
            this.closeFullscreen();
        }
        this.isFullscreen = !this.isFullscreen;
    }
    goToProfile() {
        let userId = this.authService.getUserId();
        this.router.navigate(['/profile', userId]);
    }

    openFullscreen() {
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if ((<any>elem).webkitRequestFullscreen) { /* Safari */
            (<any>elem).webkitRequestFullscreen();
        } else if ((<any>elem).msRequestFullscreen) { /* IE11 */
            (<any>elem).msRequestFullscreen();
        }
    }

    closeFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if ((<any>document).webkitExitFullscreen) { /* Safari */
            (<any>document).webkitExitFullscreen();
        } else if ((<any>document).msExitFullscreen) { /* IE11 */
            (<any>document).msExitFullscreen();
        }
    }
    signOut() {
        this.authService.signOut();
        this.router.navigate(['/auth/login']);
    }
    fetchUserData(): void {
        // Example: Fetch user data from a service
        // this.authService.getUserProfile().subscribe((user) => {
        //   this.user = user;
        // });
      }
    
      getInitials(name: string): string {
        return name
          .split(' ')
          .map((part) => part[0])
          .join('')
          .toUpperCase();
      }
    

      logout(): void {
        this.profilePanel.hide();
      //  this.authService.logout();
        this.router.navigate(['/auth/login']);
      }
}
