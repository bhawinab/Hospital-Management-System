import { Component, Input } from '@angular/core';
import { AppointmentService } from 'src/app/demo/service/appointment.service';

@Component({
  selector: 'app-patient-treatement-history',
  templateUrl: './patient-treatement-history.component.html',
  styleUrl: './patient-treatement-history.component.scss'
})
export class PatientTreatementHistoryComponent {
  @Input() PatientId :number;
  displayDialog: boolean = false;
  appointmentDetails: any;
  appointmentHistory:any;
  constructor(private appointment:AppointmentService){}

  ngOnInit(){
    this.getAppointmentHistory();

  }
  getAppointmentHistory(){
    this.appointment.getAppointmentHistory(this.PatientId).subscribe((data:any)=>{
      this.appointmentHistory = data;
    });
  }
  viewAppointment(appointmentId){
    this.appointment.getAppointmentDetailsById(appointmentId).subscribe((data:any)=>{
      this.appointmentDetails = data;
      this.displayDialog = true;
    });
  }
  closeDialog() {
    this.displayDialog = false;
  }
  getStatusSeverity(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'scheduled':
        return 'info';
      case 'cancelled':
        return 'danger';
      case 'in-progress':
        return 'warning';
      default:
        return 'info';
    }
  }
  isWeightNormal(weight: number): boolean {
    return weight >= 40 && weight <= 100;
  }

  isBPNormal(bp: string): boolean {
    const [systolic, diastolic] = bp.split('/').map(Number);
    return (
      systolic >= 90 && systolic <= 120 &&
      diastolic >= 60 && diastolic <= 80
    );
  }

  getBPWarningIcon(bp: string): string {
    const [systolic, diastolic] = bp.split('/').map(Number);
    if (systolic > 140 || diastolic > 90) {
      return 'pi pi-exclamation-circle text-red-500';
    }
    if (systolic < 90 || diastolic < 60) {
      return 'pi pi-exclamation-triangle text-yellow-500';
    }
    return 'pi pi-exclamation-triangle text-yellow-600';
  }

  getBPWarningMessage(bp: string): string {
    const [systolic, diastolic] = bp.split('/').map(Number);
    if (systolic > 140 || diastolic > 90) {
      return 'High blood pressure detected';
    }
    if (systolic < 90 || diastolic < 60) {
      return 'Low blood pressure detected';
    }
    return 'Blood pressure outside normal range';
  }

  // Heart Rate checks
  isHeartRateNormal(heartRate: string): boolean {
    const rate = Number(heartRate);
    return rate >= 60 && rate <= 100;
  }

  getHeartRateWarningIcon(heartRate: string): string {
    const rate = Number(heartRate);
    if (rate > 100) {
      return 'pi pi-exclamation-circle text-red-500';
    }
    if (rate < 60) {
      return 'pi pi-exclamation-triangle text-yellow-500';
    }
    return 'pi pi-exclamation-triangle text-yellow-600';
  }

  getHeartRateWarningMessage(heartRate: string): string {
    const rate = Number(heartRate);
    if (rate > 100) {
      return 'High heart rate detected';
    }
    if (rate < 60) {
      return 'Low heart rate detected';
    }
    return 'Heart rate outside normal range';
  }

}
