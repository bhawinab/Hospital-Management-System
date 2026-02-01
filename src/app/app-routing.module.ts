import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotfoundComponent } from './demo/components/notfound/notfound.component';
import { AppLayoutComponent } from "./layout/app.layout.component";
import { ProfileComponent } from './demo/components/profile/profile.component';
import { authGuard } from './demo/guard/auth.guard';

@NgModule({
    imports: [
        RouterModule.forRoot([
            {
                path: '', component: AppLayoutComponent,
                children: [
                    { path: '', loadChildren: () => import('./demo/components/dashboard/dashboard.module').then(m => m.DashboardModule) },
                    { path: 'patients', loadChildren: () => import('./demo/components/patients/patients.module').then(m => m.PatientsModule) },
                    { path: 'appointments', loadChildren: () => import('./demo/components/appointment/appointment.module').then(m => m.AppointmentModule) },
                    { path: 'pharmacy', loadChildren: () => import('./demo/components/pharmacy/pharmacy.module').then(m => m.PharmacyModule) },
                    { path: 'reports', loadChildren: () => import('./demo/components/report/report.module').then(m => m.ReportModule) },
                    { path: 'admin', loadChildren: () => import('./demo/components/admin/admin.module').then(m => m.AdminModule)},
                    { path: 'setup', loadChildren: () => import('./demo/components/setup/setup.module').then(m => m.SetupModule) },
                    { path: 'profile/:id', component: ProfileComponent, canActivate: [authGuard] },
                ],
                canActivate: [authGuard]
            },
            { path: 'auth', loadChildren: () => import('./demo/components/auth/auth.module').then(m => m.AuthModule) },
            { path: 'notfound', component: NotfoundComponent },
            { path: '**', redirectTo: '/notfound' },
        ], { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', onSameUrlNavigation: 'reload' })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
