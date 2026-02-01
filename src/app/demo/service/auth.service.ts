import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { jwtDecode } from 'jwt-decode';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  baseUrl = environment.api.baseUrl;
  private readonly TOKEN_KEY = 'authToken';
  private readonly USER_ID = 'userId';
  private userPrivilegesSubject = new BehaviorSubject<string[]>([]); 
  userPrivileges$ = this.userPrivilegesSubject.asObservable(); 

  constructor(private http: HttpClient,
    private router: Router
  ) { }
  login(data) {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }
  getAuthToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
  isTokenExpired(): boolean {
    const token = this.getAuthToken();
    if (!token) {
      return true;
    }

    try {
      const decoded: any = jwtDecode(token);
      const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
      return decoded.exp < currentTime; // Expired if the `exp` claim is less than current time
    } catch (error) {
      console.error('Invalid token', error);
      return true; 
    }
  }
  isAuthenticated(): boolean {
    const token = this.getAuthToken();
    return token !== null && !this.isTokenExpired();
  }
  signOut(): void {
    this.removeToken(); 
    localStorage.clear(); 
    sessionStorage.clear(); 
}

  getUserId(): string | null {
    return localStorage.getItem(this.USER_ID);
  }



  setToken(token: any): void {
    localStorage.setItem(this.USER_ID, token.id);
    localStorage.setItem(this.TOKEN_KEY, token.access_token);
  }

  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getProfile() {
    return this.http.get(`${this.baseUrl}/auth/profile`);
  }
  getUserProfile() {
    return this.http.get(`${this.baseUrl}/user/profile`);
  }
  resetPassword(username: string, newPassword: string) {
    const payload = {
      username,
      newPassword,
    };
    return this.http.post(`${this.baseUrl}/auth/reset-password`, payload);
  }
  updateUserProfile(user: any) {
    return this.http.put(`${this.baseUrl}/user/profile`, user);
  }
  getUserPrivileges(userId: number): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/users/${userId}/privileges`);
  }

  loadUserPrivilegesOnInit(userId: number): Promise<void> {
    return new Promise((resolve,reject) => {
      if (this.isTokenExpired()) {
        this.router.navigate(['/auth/login']);
        resolve(); 
      }else{
        this.getUserPrivileges(userId).subscribe((privileges) => {
          this.userPrivilegesSubject.next(privileges);
          resolve(); 
        });
      }
    });
  }
  isAllowed(privilege: string): boolean {
    return this.userPrivilegesSubject.value.includes(privilege);
  }
}
