import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private baseUrl = environment.api.baseUrl;

  constructor(private http:HttpClient) { }

  getProduct(){
   return  this.http.get(`${this.baseUrl}/products`)
  }
  getCategory(){
    return this.http.get(`${this.baseUrl}/products/category`)
  }
  createItem(payload:any){
    return this.http.post(`${this.baseUrl}/products`,payload)
  }
  createBatch(payload:any){
    return this.http.post(`${this.baseUrl}/products/batch`,payload)
  }
  deleteProduct(ids:any){
    return this.http.delete(`${this.baseUrl}/products`,{params:{ids}})
  }
}
