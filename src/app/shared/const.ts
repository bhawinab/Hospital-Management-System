export enum Timing {
    MORNING = 'MORNING',
    AFTERNOON = 'AFTERNOON',
    EVENING = 'EVENING',
    NIGHT = 'NIGHT'
  }
  
  export enum BeforeOrAfterFood {
    BEFORE = 'BEFORE',
    AFTER = 'AFTER'
  }
  export enum AppointmentStatus {
    Pending = 'Pending',
    Completed = 'Completed',
    Cancelled = 'Cancelled'
  }
  
  export enum AppointmentType {
    In = 'In',
    Out ='Out'
  }

  export enum TransactionType{
    SALE = 'SALE',
    PURCHASE = 'PURCHASE',
    RETURN = 'RETURN'
  }
  export const productTypes: string[] = [
    'Tablet',
    'Syrup',
    'Injection'
  ]