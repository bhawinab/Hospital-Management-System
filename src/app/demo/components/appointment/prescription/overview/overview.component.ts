import { Component, Input } from '@angular/core';
import { PatientService } from 'src/app/demo/service/patient.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';

interface PatientRecord {
  id: string;
  gender: string;
  age: string;
  guardianName: string;
  phone: string;
  tpaId: string;
  tpaValidity: string;
  caseId: string;
  opdNo: string;
  symptoms: string[];
  consultantDoctor: {
    name: string;
    code: string;
  };
  charges: {
    name: string;
    chargeType: string;
    standardCharge: number;
    tax: string;
    appliedCharge: number;
    amount: number;
  }[];
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})

export class OverviewComponent {
  @Input() patientId: number;
  @Input() appointmentId: number;
  isPatientDataAvailable: boolean = false;
  patientData: any = {
    id: 'JEFFREY M. RANSOM (781)',
    gender: 'Male',
    age: '17 Year 10 Month 30 Days (As Of Date)',
    guardianName: 'Marting. Ransom',
    phone: '8596558012',
    tpaId: '546456',
    tpaValidity: '06/27/2023',
    caseId: '6712',
    opdNo: 'OPDN6688',
    symptoms: [
      'Asthma Asthma is a condition in which your airways narrow and swell and may produce extra mucus. This can make breathing difficult and trigger coughing, a whistling sound (wheezing) when you breathe out and shortness of breath. For some people, asthma is a minor nuisance.'
    ],
    consultantDoctor: {
      name: 'Sonia Bush',
      code: '9002'
    },
    charges: [
      {
        name: 'Appointment Fees',
        chargeType: 'Appointment',
        standardCharge: 120.00,
        tax: '(20.00%) 24.00',
        appliedCharge: 120.00,
        amount: 138.24
      }
    ]
  };
  constructor(private patientService:PatientService,private toaster:ToasterService) {}
  ngOnInit() {
    this.getPatientData();
  }

  getPatientData() {
    this.patientService.getPatientById(this.patientId).subscribe((data: any) => {
      this.patientData = data;
      this.isPatientDataAvailable = true;
    });
  }
  saveMedicalHistory() {
    let payload = {
      value : this.patientData.pastMedicalHistory
    }
    this.patientService.savePastMedicalHistory(this.patientId, payload).subscribe((data: any) => {
      this.toaster.success('Medical History Saved Successfully');
    }
  );
  }

}
