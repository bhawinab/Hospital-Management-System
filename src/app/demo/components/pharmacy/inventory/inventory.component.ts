import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TreeNode } from 'primeng/api';
import { ProductService } from 'src/app/demo/service/product.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.scss'
})
export class InventoryComponent {
  products: any[] = [];

  loading: boolean = true;
  treeNodes: TreeNode[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.getProducts();
  }

  transformToTreeNodes(products: any[]): TreeNode[] {
    return products.map(product => ({
      data: {
        id: product.id,
        name: product.name,
        brand: product.brand,
        pharmaName: product.pharmaName,
        alertLowStock: product.alertLowStock,
        alertExpiry: product.alertExpiry
      },
      children: product.batches.map(batch => ({
        data: {
          batchNumber: batch.batchNumber,
          expiryDate: batch.expiryDate
        }
      }))
    }));
  }

  getProducts() {
    this.productService.getProductsWithBatches()
      .subscribe({
        next: (products: any) => {
          this.treeNodes = this.transformToTreeNodes(products);
          this.loading = false;
        },
        error: (error) => {
          console.error('Error fetching products:', error);
        }
      });
  }

  viewProductDetails(productId: number) {
    console.log('View product details for product ID:', productId);
    
     this.router.navigate(['pharmacy/inventory/stock', productId]); 
  }

}
