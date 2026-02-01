import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class AppointmentService {
    baseUrl = environment.api.baseUrl;
    constructor(private http:HttpClient) {}
    createAppointment = (data: any) =>
        this.http.post( `${this.baseUrl}/appointments`, data);

    getAppointments = (skip: number = 0, limit: number = 10) =>
        this.http.get(`${this.baseUrl}/appointments?skip=${skip}&limit=${limit}`);

    getTodaysAppointments = () =>
        this.http.get(`${this.baseUrl}/appointments/today`);

    getAppointmentsWithPagination = ({ limit, offset }: any) =>
        this.http.get(`${this.baseUrl}/appointments?limit=${limit}&offset=${offset}`);

    getAppointmentById = (id: string) =>
        this.http.get(`${this.baseUrl}/appointments/${id}`);
    getAppointmentDetailsById = (id: string) =>{
        return this.http.get(`${this.baseUrl}/appointments/${id}/detail`);
    }

    updateAppointment = (patientId:string,physicianId:string,id: string, data: any) =>
        this.http.put( `${this.baseUrl}/appointments/${id}/patient/${patientId}/physician/${physicianId}`, data );

    deleteAppointment = (id: string) =>
        this.http.delete(`${this.baseUrl}/appointments/${id}`);
    createPrescription = (data: any) =>
        this.http.post(`${this.baseUrl}/prescriptions`, data);
    updatePrescription = (id: string, data: any) =>
        this.http.put(`${this.baseUrl}/prescriptions/${id}`, data);

      searchAppointments = () =>
        this.http.get(`${this.baseUrl}/appointments/search`);

      getMedicationForAppointment = (appointmentId: string) =>
        this.http.get(`${this.baseUrl}/appointments/${appointmentId}/medication`);

      getAppointmentHistory = (patientId: number) =>
        this.http.get(`${this.baseUrl}/appointments/patient/${patientId}/history`);
}
