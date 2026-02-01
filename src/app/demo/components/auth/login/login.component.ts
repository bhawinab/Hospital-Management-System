import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/demo/service/auth.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .pi-eye,
        :host ::ng-deep .pi-eye-slash {
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `]
})
export class LoginComponent {
    isUsernameLogin: boolean = false; // Toggle between email and username login

    returnUrl: string = '/';
    loginForm: FormGroup = new FormGroup({
        email: new FormControl(''),   // Email field
        username: new FormControl(''), // Username field
        password: new FormControl(''),
        remember: new FormControl(false)
    });

    constructor(
        public layoutService: LayoutService,
        private authService: AuthService,
        private toaster: ToasterService,
        private route: ActivatedRoute,
        private router: Router
    ) { 
        this.route.queryParams.subscribe(params => {
            this.returnUrl = params['returnUrl'] || '/';
        });
    }

    toggleLoginMode() {
        this.isUsernameLogin = !this.isUsernameLogin;
        // Reset the form fields when switching
        this.loginForm.patchValue({ email: '', username: '' });
    }

    login() {
        let loginData:any = {
            password: this.loginForm.value.password,
            remember: this.loginForm.value.remember
        };

        if (this.isUsernameLogin) {
            loginData = { ...loginData, username: this.loginForm.value.username };
        } else {
            loginData = { ...loginData, email: this.loginForm.value.email };
        }

        this.authService.login(loginData).subscribe((res: any) => {
            this.authService.setToken(res);
            this.getPrivileges(res.id);
        }, (error) => {
            console.log(error);
            if (error.status == 401) {
                this.toaster.error('Invalid Credentials');
            }
        });
    }
    getPrivileges(userId:number){ 
       this.authService.loadUserPrivilegesOnInit(userId).then(() => {
         this.router.navigate([this.returnUrl]); 
    });  
    }
}
