import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BedService {

  baseUrl = environment.api.baseUrl;

  constructor(private http:HttpClient) { }

  getBed = () =>
    this.http.get(`${this.baseUrl}/bed`);
  saveBed = (data: any) =>
    this.http.post(`${this.baseUrl}/bed`, data);
  updateBed = (data: any) =>
    this.http.put(`${this.baseUrl}/bed/${data.id}`, data);
  deleteBed = (id: number) =>
    this.http.delete(`${this.baseUrl}/bed/${id}`);
  getFloor = () =>
    this.http.get(`${this.baseUrl}/bed/floors`);
  saveFloor = (data: any) =>
    this.http.post(`${this.baseUrl}/bed/floors`, data);
  getWard = () =>
    this.http.get(`${this.baseUrl}/bed/wards`);
  saveWard = (data: any) =>
    this.http.post(`${this.baseUrl}/bed/wards`, data);
  updateWard = (data: any) =>
    this.http.put(`${this.baseUrl}/bed/wards/${data.id}`, data);
  deleteWard = (id: number) =>
    this.http.delete(`${this.baseUrl}/bed/wards/${id}`);

  getBedType = () =>
    this.http.get(`${this.baseUrl}/bed/bed-types`);
  saveBedType = (data: any) =>
    this.http.post(`${this.baseUrl}/bed/bed-types`, data);
  updateBedType = (data: any) =>
    this.http.put(`${this.baseUrl}/bed/bed-types/${data.id}`, data);
  deleteBedType = (id: number) =>
    this.http.delete(`${this.baseUrl}/bed/bed-types/${id}`);
}
