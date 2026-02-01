import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  baseURL = environment.api.baseUrl;

  constructor(private http:HttpClient) { }

  getSuppliers() {
    return this.http.get(`${this.baseURL}/suppliers`);
  }
  createSupplier(supplier: any) {
    return this.http.post(`${this.baseURL}/suppliers`, supplier);
  
  }
  updateSupplier(id:string,supplier: any) {
    return this.http.put(`${this.baseURL}/suppliers/${id}`, supplier);
  }
  deleteSupplier(id:string) {
    return this.http.delete(`${this.baseURL}/suppliers/${id}`);
  }
}
