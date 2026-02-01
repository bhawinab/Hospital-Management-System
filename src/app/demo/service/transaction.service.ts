import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  baseURL = environment.api.baseUrl;
  constructor(private http:HttpClient) { }
  getTransactions() {
    return this.http.get(`${this.baseURL}/transaction`);
  }
  getTransactionsByDateRange(fromDate: string, toDate: string) {

    return this.http.get(`${this.baseURL}/transaction?fromDate=${fromDate}&toDate=${toDate}`);
  }
  saveTransaction(data: any) {
    return this.http.post(`${this.baseURL}/transaction`, data);
  }
  getTransactionsById(id: string) {
    return this.http.get(`${this.baseURL}/transaction/${id}`);
  }
  printTransaction(id: string) {
    return this.http.get(`${this.baseURL}/transaction/${id}/print`);
  }
}
