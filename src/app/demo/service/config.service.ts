import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private baseUrl = environment.api.baseUrl;

  constructor(private http:HttpClient) { }
  getInvoiceConfig(){
    return this.http.get(`${this.baseUrl}/config/invoice`)
  }
  updateInvoiceConfig(payload:any){
    return this.http.put(`${this.baseUrl}/config/invoice`,payload)
  }
  loadhospitalInfo(){
    return this.http.get(`${this.baseUrl}/config/hospital`)
  }
  createhospitalInfo(payload:any){
    return this.http.post(`${this.baseUrl}/config/hospital`,payload)
  }

  getUpiConfig(){
    return this.http.get(`${this.baseUrl}/config/upi`)
  }
  createUpiConfig(payload:any){
    return this.http.post(`${this.baseUrl}/config/upi`,payload)
  }
}
