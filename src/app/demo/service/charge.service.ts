import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChargeService {
  baseUrl = environment.api.baseUrl;

  constructor(private http:HttpClient) { }

  getCharge = () =>
    this.http.get(`${this.baseUrl}/charge`);

  getChargeById = (id: string) =>
    this.http.get(`${this.baseUrl}/charge/${id}`);

  createCharge = (data: any) =>
    this.http.post(`${this.baseUrl}/charge`, data);

  updateCharge = (id: string, data: any) =>
    this.http.put(`${this.baseUrl}/charge/${id}`, data);
  deleteCharge = (id: string) =>
    this.http.delete(`${this.baseUrl}/charge/${id}`);

  getChargeCategory = () =>
    this.http.get(`${this.baseUrl}/charge/categories`);
  getChargeCategoryById = (id: string) =>
    this.http.get(`${this.baseUrl}/charge/categories/${id}`);
  createChargeCategory = (data: any) =>
    this.http.post(`${this.baseUrl}/charge/categories`, data);
  updateChargeCategory = (id: string, data: any) =>
    this.http.put(`${this.baseUrl}/charge/categories/${id}`, data);
  deleteChargeCategory = (id: string) =>
    this.http.delete(`${this.baseUrl}/charge/categories/${id}`);

  getUnitType = () =>
    this.http.get(`${this.baseUrl}/charge/units`);
  getUnitTypeById = (id: string) =>
    this.http.get(`${this.baseUrl}/charge/units/${id}`);
  createUnitType = (data: any) =>
    this.http.post(`${this.baseUrl}/charge/units`, data);
  updateUnitType = (id: string, data: any) =>
    this.http.put(`${this.baseUrl}/charge/units/${id}`, data);
  deleteUnitType = (id: string) =>
    this.http.delete(`${this.baseUrl}/charge/units/${id}`);

  getChargesByAppointmentId = (id: number) =>
    this.http.get(`${this.baseUrl}/charge/appointment/${id}`);

  addCharge(appointmentId: number, data: any) {
    return this.http.post(`${this.baseUrl}/charge/appointment/${appointmentId}`, data);
  }
  deletePatientCharge = (appointmentId : number ,chargeId: number) =>
    this.http.delete(`${this.baseUrl}/charge/appointment/${appointmentId}/${chargeId}`);

  printCharges(appointmentId: number) {
    return this.http.get(`${this.baseUrl}/charge/appointment/${appointmentId}/print`);
  }

}
