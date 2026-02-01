import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PharmacyRoutingModule } from './pharmacy-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { InventoryComponent } from './inventory/inventory.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductFormComponent } from './product-list/product-form/product-form.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TransactionComponent } from './transaction-list/transaction/transaction.component';
import { InventoryStockComponent } from './inventory-stock/inventory-stock.component';
import { TransactionListComponent } from './transaction-list/transaction-list.component';
import { InvoiceNumberConfigDialogComponent } from './transaction-list/invoice-number-config/invoice-number-config.component';
import { ViewTransactionComponent } from './transaction-list/view-transaction/view-transaction.component';


@NgModule({
  declarations: [InventoryComponent,
    ProductListComponent,
    ProductFormComponent,
    TransactionComponent,
    TransactionListComponent,
    InvoiceNumberConfigDialogComponent,
    ViewTransactionComponent,
  InventoryStockComponent],
  imports: [
    CommonModule,
    PharmacyRoutingModule,
    SharedModule
  ],
  providers: [MessageService,ConfirmationService]
})
export class PharmacyModule { }
