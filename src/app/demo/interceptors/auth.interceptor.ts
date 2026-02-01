import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthService } from '../service/auth.service';
import { Router } from '@angular/router';
import { ToasterService } from '../service/toaster.service';


@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private router:Router,private toaster:ToasterService,private auth:AuthService) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let token = this.auth.getAuthToken();
    const authRequest = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token ? token : ''}`,
        }
      });
      return next.handle(authRequest).pipe(tap(() => {}, (err: any) => {
        if (err.name === 'HttpErrorResponse' && err.status === 0) {
          this.router.navigate(['auth/error-page']); 
        }
        if (err.status === 401 || err.status === 403) {
           this.toaster.warn('Unauthorized Access');
           this.router.navigate(['auth/login']);
        }
        else if ( err.status == 418){
          this.toaster.error(err.error.message);
        }
      }));
  }
}
