import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
export interface UserProfile {
  id: number;
  email: string;
  phone: string;
  username: string;
  name?: string;
  specialization?: string;
  qualification?: string;
  experience?: string;
  department?: string;
  licenseNumber?: string;
  isActive: boolean;
  theme?: string;
  bio?: string;
  address?: string;
  profileImage?: string; // Will store base64 if needed
}
@Injectable({
  providedIn: 'root'
})
export class UserService {
  baseURL = environment.api.baseUrl

  constructor(private http:HttpClient) { }

  getAllUser(role:string =''){
    return this.http.get(`${this.baseURL}/users?role=${role}`)
  }
  getUserById(id:string){
    return  this.http.get(`${this.baseURL}/users/${id}`)
  }
  createUser(data:any){
    return this.http.post(`${this.baseURL}/users`, data)
  }

  updateUser(id:string, data:any){
    return this.http.put(`${this.baseURL}/users/${id}`, data)
  }
  deleteUser(id:string){
    return this.http.delete(`${this.baseURL}/users/${id}`)
  }
  getProfile(userId: number){
    return this.http.get(`${this.baseURL}/profile/${userId}`)
  }
  updateProfile(userId: number, profileData: any){
    return this.http.patch(`${this.baseURL}/profile/${userId}`, profileData)
  }
}
