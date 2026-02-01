import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ProductService } from 'src/app/demo/service/product.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';
import { DatePipe } from '@angular/common';
import { productTypes } from 'src/app/shared/const';
import { SpinnerService } from 'src/app/demo/service/spinner.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
  providers: [DatePipe]
})
export class ProductFormComponent {
  productForm!: FormGroup;
  editMode = false;
  productId!: number;
  minDate: Date; 
  displayLegend: boolean = false;
  productTypes = productTypes;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private confirmationService: ConfirmationService,
    private toaster: ToasterService,
    private spinner: SpinnerService
  ) {
    this.minDate = new Date(); 
  }

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
  }

  initForm(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      brand: ['', Validators.required],
      pharmaName:['', Validators.required],
      description: [''],
      dosage: [''],
      productType: [ this.productTypes[0], Validators.required],
      alertLowStock: [null, Validators.required],
      batches:  this.fb.array([this.initBatchForm()])
    });
  }

  initBatchForm(): FormGroup {
    const batch = this.fb.group({
      id : [0],
      dosage: [''],
      batchNumber: ['', Validators.required],
      expiryDate: [null, Validators.required],
      quantity: [0, Validators.required],
      mrp: [0, Validators.required],
      purchasePrice: [0, Validators.required],
      marginPrice: [0, Validators.required]
    });

    batch.get('purchasePrice')?.valueChanges.subscribe(() => this.calculateMargin(batch));
    batch.get('mrp')?.valueChanges.subscribe(() => this.calculateMargin(batch));
    return batch;
  }
  get batches(): FormArray {
    return this.productForm.get('batches') as FormArray;
  }

  addBatch(): void {
    this.batches.push(this.initBatchForm()); 
  }

  removeBatch(index: number): void {
    this.batches.removeAt(index);
  }



  checkEditMode(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editMode = true;
        this.productId = +params['id'];
        this.getProduct(this.productId);
      }
    });
  }

  getProduct(id: number): void {
    this.spinner.show();
    this.productService.getProduct(id)
      .subscribe({
        next: (product:any) => {
          this.spinner.hide();
          let noOfBatch = product.batches.length;
          if(noOfBatch === 0){
            noOfBatch = 1;
          }
          for(let i=0; i<noOfBatch-1; i++){
            this.addBatch();
          }

          product.batches.forEach((batch, index) => {
            if (batch.expiryDate) {
              batch.expiryDate = new Date(batch.expiryDate);
            }
            //batch.get('purchasePrice')?.valueChanges.subscribe(() => this.calculateMargin(batch));
            //batch.get('mrp')?.valueChanges.subscribe(() => this.calculateMargin(batch));
          });

          this.productForm.patchValue(product);
        },
        error: (error) => {
          this.toaster.error("Failed to fetch product.")
          this.spinner.hide();
        }
      });
  }
  backToProductList(): void {
    //back using browser history
    window.history.back();
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched(); // Show validation errors if form is invalid
      return;
    }

    if (this.editMode) {
      this.updateProduct();
    } else {
      this.createProduct();
    }
  }

  createProduct(): void {
    this.productService.createProduct(this.productForm.value)
      .subscribe({
        next: () => {
          this.toaster.success("Product created!")
          // this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Product created!' });
          this.router.navigate(['/pharmacy/products']);
        },
        error: (error) => {
          console.error('Error creating product:', error);
          this.toaster.error("Failed to create product.")
          // this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to create product.' });
          // Handle error appropriately
        }
      });
  }

  updateProduct(): void {
    this.productService.updateProduct(this.productId, this.productForm.value)
      .subscribe({
        next: () => {
          this.toaster.success("Product updated!")
          // this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Product updated!' });
          this.router.navigate(['/pharmacy/products']);
        },
        error: (error) => {
          console.error('Error updating product:', error);
          this.toaster.error("Failed to update product.")
          // this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to update product.' });
          // Handle error appropriately
        }
      });
  }

  confirmDeleteProduct(): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this product? This action cannot be undone.',
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.deleteProduct();
      }
    });
  }

  deleteProduct(): void {
    this.productService.deleteProduct(this.productId)
      .subscribe({
        next: () => {
          this.toaster.success("Product deleted!")
          // this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Product deleted!' });
          this.router.navigate(['/pharmacy/products']);
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          this.toaster.error("Failed to delete product.")
          // this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete product.' });
          // Handle error appropriately
        }
      });
  }
  saveProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    if (this.editMode) {
      this.updateProduct();
    } else {
      this.createProduct();
    }
  }

  calculateMargin(batchControl: FormGroup) {
    const purchasePrice = batchControl.get('purchasePrice')?.value || 0;
    const mrp = batchControl.get('mrp')?.value || 0;

    if (purchasePrice && mrp) {
      // Calculate margin amount
      const marginAmount = mrp - purchasePrice;
      
      // Calculate margin percentage
      const marginPercentage = ((marginAmount / purchasePrice) * 100).toFixed(2);

      // Set margin price and percentage
      batchControl.patchValue({
        marginPrice: marginAmount,
        marginPercentage: parseFloat(marginPercentage)
      }, { emitEvent: false });
    }
  }

  showLegend() {
    this.displayLegend = true;
  }


}
