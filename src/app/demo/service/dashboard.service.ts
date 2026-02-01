import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  baseUrl = environment.api.baseUrl;

  constructor(private http:HttpClient) {}
  getTodaysStats(){
    return this.http.get(`${this.baseUrl}/dashboard/todays-stats`);
  }

  getUpcomingAppointments(){
    return this.http.get(`${this.baseUrl}/dashboard/upcoming-appointments`);
  }

  getLowStockAlerts(){
    return this.http.get(`${this.baseUrl}/dashboard/low-stock-alerts`);
  }

  getPatientDemographics(){
    return this.http.get(`${this.baseUrl}/dashboard/patient-demographics`);
  }
  getExpiringMedications(){
    return this.http.get(`${this.baseUrl}/dashboard/expiring-medications`);
  }
}
