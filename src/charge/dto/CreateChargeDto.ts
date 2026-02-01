export class CreateChargeDto {
  name: string;
  categoryId: number;
  standardCharge: number;
  description?: string;
  tax: number;
  unitTypeId: number;
}
