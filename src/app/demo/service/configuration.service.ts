import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {
  baseURL = environment.api.baseUrl;

  constructor(private http:HttpClient) { }

  getConfigurations() {
    return this.http.get(`${this.baseURL}/configurations`);
  }
  updateConfiguration(id: string, configuration: any) {
    return this.http.put(`${this.baseURL}/configurations/${id}`, configuration); 
  }
}
