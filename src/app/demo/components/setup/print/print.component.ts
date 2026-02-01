import { Component, ElementRef, ViewChild } from '@angular/core';
import { TemplateService } from 'src/app/demo/service/template.service';

@Component({
  selector: 'app-print',
  templateUrl: './print.component.html',
  styleUrl: './print.component.scss'
})
export class PrintComponent {
  printList:any[] = [];
  displayTemplate: boolean = false;
  selectedTemplate: any = null;
  @ViewChild('templateIframe', { static: false }) templateIframe!: ElementRef;
  constructor(private templateService:TemplateService){}
  ngOnInit() {
    this.getPrintList();
  }
  getPrintList() {
    this.templateService.getTemplates().subscribe((data: any) => {
      this.printList = data;
    });
  }
  getPrintTemplate(templateId: number) {
    this.templateService.getTemplate(templateId).subscribe((data: any) => {
      this.selectedTemplate = data;
      this.displayTemplate = true; 
      setTimeout(() => {
        const iframeDoc = this.templateIframe.nativeElement.contentDocument || this.templateIframe.nativeElement.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(this.selectedTemplate.htmlContent);
        iframeDoc.close();
      }, 0); 
    });
  }
  onDialogHide() {
    this.selectedTemplate = null; 
  }

}
