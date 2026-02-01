import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class PatientService {
    baseUrl = environment.api.baseUrl;
    constructor(private http:HttpClient) {}

    createPatient(data: any) {
        return this.http.post(`${this.baseUrl}/patients`, data);
    }
    updatePatient(id:number,data:any) {
        return this.http.put(`${this.baseUrl}/patients/${id}`, data);
    }

    getPatients() {
        return this.http.get(`${this.baseUrl}/patients`);
    }
    getPatientsLazy(page: number, limit: number, sortField: string, sortOrder: string){
        const params = new HttpParams()
        .set('page', page.toString())
        .set('limit', limit.toString())
        .set('sortField', sortField)
        .set('sortOrder', sortOrder.toString());

        return this.http.get(`${this.baseUrl}/patients/lazy`, {params});
    }

    getPatientById = (id: number) => this.http.get(`${this.baseUrl}/patients/${id}`);

    savePastMedicalHistory = (id: number, data: any) => this.http.post(`${this.baseUrl}/patients/${id}/past-medical-history`, data);

    deletePatientById = (id: number) => this.http.delete(`${this.baseUrl}/patients/${id}`);


    getAppointmentsForPatient = (id: number) => this.http.get(`${this.baseUrl}/patients/${id}/appointments`);

    getPrescriptionsForPatient(patientId: number) {
        return this.http.get(`${this.baseUrl}/patients/${patientId}/prescriptions`);
      }
      getPatientByPhoneNumber(phoneNumber: string) {
        return this.http.get(`${this.baseUrl}/patients/phone/${phoneNumber}`);
      }

}
