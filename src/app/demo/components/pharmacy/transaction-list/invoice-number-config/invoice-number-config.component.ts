import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToasterService } from 'src/app/demo/service/toaster.service';
import { ConfigService } from 'src/app/demo/service/config.service';

@Component({
  selector: 'app-invoice-number-config',
  templateUrl: './invoice-number-config.component.html',
  styleUrls: ['./invoice-number-config.component.scss']
})
export class InvoiceNumberConfigDialogComponent implements OnInit {
  invoiceConfigForm: FormGroup;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private fb: FormBuilder,
    private configService: ConfigService,
    private toaster: ToasterService,
    private spinner: NgxSpinnerService
  ) {
    this.invoiceConfigForm = this.fb.group({
      transaction: ['auto', Validators.required],
      prefix: ['', Validators.required],
      nextNumber: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit() {
    this.getInvoiceConfig();
  }

  getInvoiceConfig() {
    this.spinner.show();
    this.configService.getInvoiceConfig().subscribe({
      next: (data: any) => {
        this.spinner.hide();
        this.invoiceConfigForm.patchValue(data);
      },
      error: (error: any) => {
        console.error(error);
        this.spinner.hide();
        this.toaster.error("Error fetching Invoice Number Configuration");
      }
    });
  }

  save() {
    if (this.invoiceConfigForm.invalid) {
      return;
    }
    this.spinner.show();
    this.configService.updateInvoiceConfig(this.invoiceConfigForm.value).subscribe({
      next: (data: any) => {
        this.spinner.hide();
        this.toaster.success("Invoice Number Configuration Updated Successfully");
        this.ref.close(true); 
      },
      error: (error: any) => {
        console.error(error);
        this.spinner.hide();
        this.toaster.error("Error while updating Invoice Number Configuration");
        this.ref.close(false); 
      }
    });
  }

  cancel() {
    this.ref.close(false); 
  }
}