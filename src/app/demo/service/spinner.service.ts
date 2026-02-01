import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  constructor(private NgxSpinner:NgxSpinnerService) { }
  show(){
    this.NgxSpinner.show();
  }
  hide(){
    this.NgxSpinner.hide();
  }
}
