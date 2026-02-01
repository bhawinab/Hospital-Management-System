import { BeforeOrAfterFood, Timing } from '@prisma/client';

class MedicationDto {
  productId: number;

  dose: string;
  timing: Timing[];

  beforeOrAfterFood: BeforeOrAfterFood;

  quantity: number;

  days: number;
}

export class CreatePrescriptionDto {
  appointmentId: number;

  createdDate: string;

  notes: string;
  diagnosis: string;
  presentMedicalHistory: string;
  medication: MedicationDto[];
}
