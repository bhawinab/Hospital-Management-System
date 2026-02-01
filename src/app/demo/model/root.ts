export interface Appointment {
    id: number
    patientId: number
    physicianId: number
    appointmentDate: string
    // durationMinutes: number
    weight: number
    mlc: string
    broughtBy: string
    initialResponse: string
    triage: number
    gcs: string
    bp: string
    heartRate: string
    sp02: string
    respiratoryRate: string
    temperature: string
    grbs: string
    allergy: string
    allergyDetails: string
    type: string
    status: string
    createdAt: string
    updatedAt: string
    deletedAt: any
    isActive: boolean
    patient: Patient
    physician: Physician
    Prescription: any
  }
  
  export interface Patient {
    id: number
    firstName: string
    lastName: string
    address: string
    city: string
    state: string
    zipCode: string
    phoneNumber: string
    gender: string
    dateOfBirth: any
    age: any
    bloodGroup: string
    identificationMark: string
    email: string
    createdAt: string
    updatedAt: string
    deletedAt: any
    isActive: boolean
  }
  
  export interface Physician {
    id: number
    email: string
    username: string
    name: string
    password: string
    createdAt: string
    updatedAt: string
    deletedAt: any
    roles: string
    isActive: boolean
    qualifications: string
    theme: string
  }
  // product.model.ts
export interface Product {
  id?: number;
  genericName: string;
  brandName: string;
  pharmaName: string;
}

// batch.model.ts
export interface Batch {
  id?: number;
  productId: number;
  expDate: Date;
  batchNo: string;
  quantity: number;
  mrp: number;
  purchasePrice: number;
  marginPrice: number;
}
