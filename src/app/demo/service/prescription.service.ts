import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class PrescriptionService {
  constructor(private _apiService: ApiService) { }

  getPrescription = () => this._apiService.get(`prescription`);

  getPrescriptionById = (id: string) =>
    this._apiService.get(`prescription/${id}`);

  addPrescription = (data: any) =>
    this._apiService.post({ url: `prescription`, data });

  updatePrescription = (id: string, data: any) =>
    this._apiService.put({ url: `prescription/${id}`, data });

  deletePrescription = (id: string) =>
    this._apiService.delete(`prescription/${id}`);

  getPrintTemplate = (id: string) =>
    this._apiService.get(`prescriptions/${id}/print`)
  createPrintTemplate = (data: any) =>
    this._apiService.post({ url: 'prescription/template', data })

  openPrint(data: any): void {
    const windowObject = window;

    try {
      const printIFrame = windowObject.document.createElement('iframe');
      printIFrame.name = "PrintFrame";
      printIFrame.style.position = "absolute";
      printIFrame.style.top = "-1000000px";

      if (windowObject.document.body) {
        windowObject.document.body.appendChild(printIFrame);
      } else {
        console.error('Failed to append iframe: Document body not available');
        return;
      }

      const frameDoc = printIFrame.contentWindow?.document;
      if (!frameDoc) {
        console.error('Failed to access iframe content window');
        windowObject.document.body.removeChild(printIFrame);
        return;
      }
      frameDoc.open();
      frameDoc.write(data.html);
      frameDoc.close();

      // Customize printing options (optional)
      // You could add logic here to set styles, margins, etc. based on data

      // Print and remove iframe
      setTimeout(() => {
        frameDoc?.defaultView?.focus();
        frameDoc?.defaultView?.print();
        windowObject.document.body.removeChild(printIFrame);
      }, 200);
    } catch (error) {
      console.error('Error during printing:', error);
    }
  }
}
