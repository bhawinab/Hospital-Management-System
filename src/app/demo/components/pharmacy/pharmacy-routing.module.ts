import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InventoryComponent } from './inventory/inventory.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductFormComponent } from './product-list/product-form/product-form.component';
import { TransactionComponent } from './transaction-list/transaction/transaction.component';
import { InventoryStockComponent } from './inventory-stock/inventory-stock.component';
import { TransactionListComponent } from './transaction-list/transaction-list.component';
import { ViewTransactionComponent } from './transaction-list/view-transaction/view-transaction.component';

const routes: Routes = [
  {
    path: 'inventory',
    component: InventoryComponent
  
  },
  {
    path: 'inventory/stock/:id',
    component: InventoryStockComponent
  },
  {
    path: 'products',
    component: ProductListComponent
  },
  {
    path: 'products/new',
    component: ProductFormComponent
  },
  {
    path: 'products/:id/edit',
    component: ProductFormComponent
  },
  {
    path:'transactions',
    component: TransactionListComponent
  },
  {
    path:'transactions/new',
    component: TransactionComponent
  },
  {
    path:'transactions/:id/edit',
    component: TransactionComponent
  },
  {
    path:'transactions/view/:id',
    component: ViewTransactionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PharmacyRoutingModule { }
