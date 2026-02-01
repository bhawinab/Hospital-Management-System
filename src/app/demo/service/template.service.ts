import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {

  baseURL = environment.api.baseUrl;

  constructor(private http:HttpClient) { }

  getTemplates() {
    return this.http.get(`${this.baseURL}/templates`);
  }
  saveAsTemplate(data) {
    return this.http.post(`${this.baseURL}/templates/deafult`,data);
  }
  getTemplate(templateId) {
    return this.http.get(`${this.baseURL}/templates/${templateId}`);
  }
}
