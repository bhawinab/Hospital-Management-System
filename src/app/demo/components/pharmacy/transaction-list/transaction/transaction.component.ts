import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { PatientService } from 'src/app/demo/service/patient.service';
import { ProductService } from 'src/app/demo/service/product.service';
import { TransactionService } from 'src/app/demo/service/transaction.service';
import { TransactionType } from 'src/app/shared/const';
import { InvoiceNumberConfigDialogComponent } from '../invoice-number-config/invoice-number-config.component';
import { ConfigService } from 'src/app/demo/service/config.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';
import { Title } from '@angular/platform-browser';
import { ToasterService } from 'src/app/demo/service/toaster.service';
import { PrescriptionService } from 'src/app/demo/service/prescription.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { AppointmentService } from 'src/app/demo/service/appointment.service';

@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.scss'],
  providers: [DialogService]
})
export class TransactionComponent implements OnInit {
  transactionForm!: FormGroup;
  products: any[] = [];
  filteredProducts: any[] = [];
  transactionTypes: any[] = [];
  paymentMethods: any[] = [
    { label: 'Cash', value: 'Cash' },
    { label: 'UPI', value: 'UPI' },
    { label: 'Card', value: 'Card' },
  ];
  clonedProducts: { [s: number]: any } = {};
  invoiceConfigDialogRef!: DynamicDialogRef;
  transaction: any;
  filteredAppointments: any[] = [];
  allAppointments: any[] = [];
  isFirstAppointmentLoad = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private transactionService: TransactionService,
    private productService: ProductService,
    private dialogService: DialogService,
    private configService: ConfigService,
    private spinner:SpinnerService,
    private title:Title,
    private toaster:ToasterService,
    private prescriptionService: PrescriptionService,
    private appointmentService: AppointmentService
  ) {
    this.title.setTitle('Invoice | Hospital Management System')
   }

  ngOnInit(): void {
    this.fetchProducts();
    this.initTransactionForm();
    this.transactionTypes = Object.keys(TransactionType).map(key => {
      return {
        label: key,
        value: TransactionType[key]
      };
    });
  }

  getInvoiceNumberFromForm(){
    return this.transactionForm.get('invoiceNumber')?.value;
  }

  fetchProducts() {
    this.productService.getProductforSale().subscribe({
      next: (products:any) => {
        this.products = products;
        this.filteredProducts = this.products;
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      }
    });
  }

  

  initTransactionForm() {
    this.transactionForm = this.fb.group({
      invoiceNumber: ['', Validators.required],
      invoiceDate: [new Date(), Validators.required],
      customerName: [''],
      patientId: [null],
      totalAmount: [0, Validators.required],
      globalDiscount: [0],
      transactionType: [TransactionType.SALE, Validators.required],
      paymentMethod: ['Cash', Validators.required],
      notes: [''],
      Appointment: [null],
      subTotal: [0],
      totalDiscount: [0],
      
      items: this.fb.array([])
    });
    this.addTransactionItem();
    this.getInvoiceNumber()
    this.transactionForm.get('globalDiscount')?.valueChanges.subscribe(discount => {
      this.applyGlobalDiscount(discount);
    });

  }
  applyGlobalDiscount(discount: number) {
    this.transactionItems.controls.forEach(item => {
      item.patchValue({
        discount: discount
      });
      this.calculateItemDiscount(item);
    });
    this.updateTotalAmount();
  }
  calculateItemDiscount(item: any) {
    const quantity = item.get('quantity')?.value || 0;
    const unitPrice = item.get('unitPrice')?.value || 0;
    const discount = item.get('discount')?.value || 0;
    
    const amount = quantity * unitPrice;
    const discountAmount = (amount * discount) / 100;
    const finalAmount = amount - discountAmount;

    item.patchValue({
      amount: amount,
      discountAmount: discountAmount,
      finalAmount: finalAmount
    }, { emitEvent: false });
  }

  onDiscountChange(item: any) {
    this.calculateItemDiscount(item);
    this.updateTotalAmount();
  }

  updateTotalAmount() {
    let subTotal = 0;
    let totalDiscount = 0;
    let finalTotal = 0;

    this.transactionItems.controls.forEach(item => {
      subTotal += item.get('amount')?.value || 0;
      totalDiscount += item.get('discountAmount')?.value || 0;
      finalTotal += item.get('finalAmount')?.value || 0;
    });

    this.transactionForm.patchValue({
      subTotal: subTotal,
      totalDiscount: totalDiscount,
      totalAmount: finalTotal
    });
  }

  onQuantityChange(item: any) {
    this.calculateItemDiscount(item);
    this.updateTotalAmount();
  }

  onProductSelect(item: any, product: any) {
    item.patchValue({
      productId: product.value.id,
      unitPrice: product.value.batches[0].mrp,
      discount: this.transactionForm.get('globalDiscount')?.value || 0
    });
    this.calculateItemDiscount(item);
    this.updateTotalAmount();
  }
  async filterAppointments(event: AutoCompleteCompleteEvent) {
    if(!this.isFirstAppointmentLoad){
      await this.appointmentService.searchAppointments().subscribe({
        next: (appointments: any) => {
          this.allAppointments = appointments;
          this.isFirstAppointmentLoad = true;
          this.filteredAppointments = this.allAppointments.filter(appointment =>{
            // Filter by appointment id
            return appointment.id.toString().includes(event.query);
          });
        },
        error: (error) => {
          console.error('Error fetching appointments:', error);
        }
      });
    }
    else{
      this.filteredAppointments = this.allAppointments.filter(appointment =>{
        // Filter by appointment id
        return appointment.id.toString().includes(event.query);
      });
    }
  }
  
  getMedicationforAppointment(){
    this.appointmentService.getMedicationForAppointment(this.transactionForm.get('Appointment')?.value.id).subscribe({
      next: (appointment: any) => {
        this.transactionItems.clear();
        this.transactionForm.get('customerName')?.setValue(this.transactionForm.get('Appointment')?.value.patient.firstName + ' ' + this.transactionForm.get('Appointment')?.value.patient.lastName);

        appointment.medication.forEach((medication: any) => {
          const product = this.getProductById(medication.productId);

          const item = this.fb.group({
            productId: [medication.productId, Validators.required],
            quantity: [medication.quantity, Validators.required],
            unitPrice: [product.batches[0].mrp, Validators.required],
            amount: [product.batches[0].mrp * medication.quantity, Validators.required],
            discount: [this.transactionForm.get('globalDiscount')?.value || 0],
            discountAmount: [this.transactionForm.get('globalDiscount')?.value * product.batches[0].mrp * medication.quantity || 0],
            finalAmount: [product.batches[0].mrp * medication.quantity - (this.transactionForm.get('globalDiscount')?.value * product.batches[0].mrp * medication.quantity || 0)]
          });
          this.transactionItems.push(item);
        });
        this.updateTotalAmount();
      },
      error: (error) => {
        console.error('Error fetching medications:', error);
      }
    });
  }
  getBatchOptions(productId: number): any[] {
    const product = this.getProductById(productId);
    return product ? product.batches : [];
  }
  addTransactionItem() {
    const item = this.fb.group({
      productId: [null, Validators.required],
      quantity: [1, Validators.required],
      unitPrice: [0, Validators.required],
      amount: [0, Validators.required],
      discount: [0], 
      discountAmount: [0], 
      finalAmount: [0] 
    });
    this.transactionItems.push(item);
    
  }

  get transactionItems(): FormArray {
    return this.transactionForm.get('items') as FormArray;
  }

  filterProducts(event: any) {
    let query = event.query;
    this.filteredProducts = this.products.filter(product => product.name.toLowerCase().includes(query.toLowerCase()));
  }


  getProductById(productId: number): any | undefined {
    return this.products.find(product => product.id === productId);
  }


  deleteItem(index: number) {
    this.transactionItems.removeAt(index);
    this.updateTotalAmount();
  }

  saveTransaction(print:boolean = false) {
    
    
    if (this.transactionForm.valid) {
      this.spinner.show()
      const transactionData = this.transactionForm.getRawValue();
      transactionData.items.forEach((item: any) => {
        delete item.product;
        item.discount = item.discountAmount;
        item.amount = item.finalAmount;
      });
      this.transactionService.saveTransaction(transactionData)
        .subscribe({
          next: (data:any) => {
            this.spinner.hide()
            this.transaction = data
            this.toaster.success('Transaction saved successfully');
            if (print) {
              this.printInvoice();
            }
            this.router.navigate(['/pharmacy/transactions']);

          },
          error: (error) => {
            this.spinner.hide()
            this.toaster.error('Error saving transaction');
          }
        });
    }
  }

  onRowEditInit(item: any) {
    this.clonedProducts[item.value.productId] = { ...item.value };
  }

  onRowEditSave(item: any) {
    if (item.valid) {
      delete this.clonedProducts[item.value.productId];
    } else {
      // Handle invalid form - perhaps display an error message
    }
  }

  onRowEditCancel(item: any, index: number) {
    this.transactionItems.at(index).patchValue({ ...this.clonedProducts[item.value.productId] });
    delete this.clonedProducts[item.value.productId];
  }

  printInvoice() {
    this.toaster.info('Administrator has disabled this feature');
   // this.prescriptionService.openPrint({html: this.getPrintHtml(this.transaction)})
  }
  openInvoiceConfigDialog() {
    this.invoiceConfigDialogRef = this.dialogService.open(InvoiceNumberConfigDialogComponent, {
      header: 'Invoice Number Configuration',
      width: '45%',
      height: 'auto'
    });

    this.invoiceConfigDialogRef.onClose.subscribe((result: boolean) => {
      if (result) {
        // Invoice config updated successfully, refresh data if needed
        this.getInvoiceNumber(); // Assuming you have a method to get the updated config
      }
    });
  }
  getInvoiceNumber(){
    this.spinner.show()
    this.configService.getInvoiceConfig().subscribe((res:any)=>{
      if( res.transaction == 'auto'){
        let result = res.prefix + res.nextNumber
        this.transactionForm.get('invoiceNumber').setValue(result)
        this.transactionForm.get('invoiceNumber').disable()
      }else{
        this.transactionForm.get('invoiceNumber').enable()
      }
      this.spinner.hide()
    })
  }
}