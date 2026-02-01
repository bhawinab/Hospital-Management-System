import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ConfigService } from 'src/app/demo/service/config.service';
import { ConfigurationService } from 'src/app/demo/service/configuration.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  hospitalForm: FormGroup;

  constructor(private fb: FormBuilder, private config: ConfigService,private toaster : ToasterService,private spinner:SpinnerService) {}

  ngOnInit() {
    this.hospitalForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      timings: ['', Validators.required]
    });

    this.loadHospitalInfo();
  }

  loadHospitalInfo() {
    this.spinner.show();
    this.config.loadhospitalInfo().subscribe((data: any) => {
      if (data) {
        this.hospitalForm.patchValue({
          name: data.name,
          address: data.address,
          city: data.city,
          state: data.state,
          zipCode: Number(data.zipCode),
          phoneNumber: data.phoneNumber,
          email: data.email,
          timings: data.timings
        });
        this.spinner.hide();
      }
    });
    
  }

  onSubmit() {
    if (this.hospitalForm.valid) {
      this.spinner.show();
      let payload = this.hospitalForm.value;
      payload.zipCode = `${payload.zipCode}`;
      this.config.createhospitalInfo(this.hospitalForm.value).subscribe(
        response => {
          this.spinner.hide();
          this.toaster.success('Hospital information updated successfully');
        },
        error => {
          console.error('Error updating hospital information', error);
        }
      );
    }
  }

}
