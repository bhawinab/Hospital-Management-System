import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable()
export class ProductService {
    baseURL = environment.api.baseUrl;

    constructor(private http: HttpClient) { }

    getProductsWithBatches() {
        return this.http.get(`${this.baseURL}/products?_embed=batches`);
    }
    getProduct(id: number) {
        return this.http.get(`${this.baseURL}/products/${id}`);
    }
    createProduct = (data: any) =>{
        return this.http.post(`${this.baseURL}/products`, data);
    }
    updateProduct = (id: number, data: any) =>{
        return this.http.patch(`${this.baseURL}/products/${id}`, data);
    }
    deleteProduct = (id: number) =>{
        return this.http.delete(`${this.baseURL}/products/${id}`);
    }


    getProductlist() {
        return this.http.get(`${this.baseURL}/products/list`);
    }

    getProductforSale() {
        return this.http.get(`${this.baseURL}/products/sale`);
    }


    //BAtch
    getBatchesByProductId(productId: number) {
        return this.http.get<any[]>(`${this.baseURL}/products/${productId}/batches`);
      }
    
      addBatch(productId:number, batch: any) {
        return this.http.post(`${this.baseURL}/products/${productId}/batches`, batch);
      }
    
      updateBatch(productId:number,batchId:number,batch: any) {
        return this.http.put(`${this.baseURL}/products/${productId}/batches/${batchId}`, batch);
      }
    
      deleteBatch(productId :number,batchId: number){
        return this.http.delete(`${this.baseURL}/products/${productId}/batches/${batchId}`);
      }
}
