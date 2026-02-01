import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/demo/service/product.service';
import { ToasterService } from 'src/app/demo/service/toaster.service';

@Component({
  selector: 'app-inventory-stock',
  templateUrl: './inventory-stock.component.html',
  styleUrls: ['./inventory-stock.component.scss']
})
export class InventoryStockComponent implements OnInit {
  product: any;
  goodStock: any[] = [];
  badStock: any[] = [];
  batchForm: FormGroup;
  isEditingBatch: boolean = false;
  productId: any;
  displayBatchDialog: boolean = false;
  editingBatch: any = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    private toasterService: ToasterService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.params['id'];
    this.getProduct(this.productId);
    this.fetchBatches(this.productId);
  }

  initForm(): void {
    this.batchForm = this.fb.group({
      id: [null],
      batchNumber: ['', Validators.required],
      expiryDate: [null, Validators.required],
      quantity: [null, [Validators.required, Validators.min(0)]],
      mrp: [null, [Validators.required, Validators.min(0)]],
      purchasePrice: [null, [Validators.required, Validators.min(0)]],
      marginPrice: [{ value: null, disabled: true }, Validators.required]
    });

    // Subscribe to changes in MRP and Purchase Price
    this.batchForm.get('mrp')?.valueChanges.subscribe(() => this.calculateMargin());
    this.batchForm.get('purchasePrice')?.valueChanges.subscribe(() => this.calculateMargin());
  }

  openBatchDialog(batch: any = null) {
    this.editingBatch = batch;
    if (batch) {
      this.batchForm.patchValue(batch);
    } else {
      this.batchForm.reset();
    }
    this.displayBatchDialog = true;
  }
  
  closeBatchDialog() {
    this.displayBatchDialog = false;
    this.editingBatch = null;
    this.batchForm.reset();
  }
  saveBatch() {
    if (this.batchForm.valid) {
      const batchData = this.batchForm.value;
      if (this.editingBatch) {
        this.updateBatch();
        
      } else {
        this.addBatch();
      }
      this.closeBatchDialog();
    }
  }

  calculateMargin(): void {
    const mrp = this.batchForm.get('mrp')?.value;
    const purchasePrice = this.batchForm.get('purchasePrice')?.value;

    if (mrp && purchasePrice) {
      const marginPrice = mrp - purchasePrice;
      this.batchForm.patchValue({ marginPrice: marginPrice });
      
    } else {
      this.batchForm.patchValue({ marginPrice: null });
    }
  }

  getProduct(productId: number): void {
    this.productService.getProduct(productId).subscribe({
      next: (product: any) => {
        this.product = product;
      },
      error: (error) => {
        console.error('Error fetching product:', error);
      }
    });
  }

  fetchBatches(productId: number): void {
    this.productService.getBatchesByProductId(productId).subscribe({
      next: (batches: any[]) => {
        const currentDate = new Date();
        this.goodStock = batches.filter(batch => 
          new Date(batch.expiryDate) > currentDate 
        );
        this.badStock = batches.filter(batch => 
          new Date(batch.expiryDate) <= currentDate 
        );
      },
      error: (error) => {
        console.error('Error fetching batches:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.batchForm.valid) {
      if (this.isEditingBatch) {
        this.updateBatch();
      } else {
        this.addBatch();
      }
    }
  }

  addBatch(): void {
    if (this.batchForm.valid) {
      const payload = this.batchForm.getRawValue();
      delete payload.id;
      this.productService.addBatch(this.productId, payload).subscribe({
        next: (batch: any) => {
          this.refreshBatches();
          this.initForm();
          this.toasterService.success( 'Batch added successfully');
        },
        error: (error) => {
          this.toasterService.error('Error adding batch');
          console.error('Error adding batch:', error);
        }
      });
    }
  }

  updateBatch(): void {
    if (this.batchForm.valid) {
      this.productService.updateBatch(this.productId, this.batchForm.value.id, this.batchForm.value).subscribe({
        next: (updatedBatch: any) => {
          this.refreshBatches();
          this.initForm();
          this.isEditingBatch = false;
        },
        error: (error) => {
          console.error('Error updating batch:', error);
        }
      });
    }
  }

  editBatch(batch: any): void {
    this.batchForm.patchValue(batch);
    this.isEditingBatch = true;
    this.calculateMargin();
  }

  deleteBatch(batchId: number): void {
    this.productService.deleteBatch(this.productId, batchId).subscribe({
      next: () => {
        this.refreshBatches();
      },
      error: (error) => {
        console.error('Error deleting batch:', error);
      }
    });
  }

  cancelEdit(): void {
    this.initForm();
    this.isEditingBatch = false;
  }

  refreshBatches(): void {
    this.fetchBatches(this.productId);
  }
}