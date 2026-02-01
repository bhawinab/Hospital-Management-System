import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigService } from 'src/app/demo/service/config.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.scss'
})
export class PaymentComponent {
  paymentForm: FormGroup;

  constructor(private fb: FormBuilder,
    private configService: ConfigService,
    private toaster: ToasterService
  ) {
    this.paymentForm = this.fb.group({
      upiId: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9.\-_]+@[a-zA-Z]+$')]],
      payeeName: ['', Validators.required],
      currency: [{ value: 'INR', disabled: true }]
    });
  }

  ngOnInit(): void {
    this.getUpiInfo();
  }

  getUpiInfo(){
    this.configService.getUpiConfig().subscribe({
      next: (data: any) => {
        this.paymentForm.patchValue(data);
      },
      error: (error: any) => {
        console.error(error);
        this.toaster.error('Error fetching UPI Payment Configuration');
      }
    });
  }

  submitPayment() {
    if (this.paymentForm.valid) {
      console.log('UPI Payment Configured:', this.paymentForm.value);
      this.configService.createUpiConfig(this.paymentForm.value).subscribe({
        next: (data: any) => {
          console.log('Payment Configuration Updated Successfully');
          this.toaster.success('Payment Configuration Updated Successfully');
        },
        error: (error: any) => {
          console.error(error);
          this.toaster.error('Error updating Payment Configuration');
        }
      });
    }
  }

  resetForm() {
    this.paymentForm.reset({
      upiId: '',
      payeeName: '',
      currency: 'INR'
    });
  }

}
