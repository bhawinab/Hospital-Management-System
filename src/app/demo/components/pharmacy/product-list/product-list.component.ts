import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/demo/service/product.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  products: any[] = [];
  filters: any = {};  // Store filter values
  page: number = 0;   // Current page index (PrimeNG uses zero-based index)
  rows: number = 10;  // Rows per page

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private title: Title,
    private spinner: SpinnerService
  ) {
    this.title.setTitle('Products');
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.filters = {
        id: params['id'] || '',
        name: params['name'] || '',
        brand: params['brand'] || '',
        pharmaName: params['pharmaName'] || '',
        expiryStart: params['expiryStart'] || null,
        expiryEnd: params['expiryEnd'] || null
      };
      this.page = params['page'] ? +params['page'] : 0;
      this.rows = params['rows'] ? +params['rows'] : 10;
      this.getProducts();
    });
  }

  getProducts() {
    this.spinner.show();
    this.productService.getProductlist()
      .subscribe({
        next: (products: any) => {
          this.products = products;
          this.applyFilters();
          this.spinner.hide();
        },
        error: (error) => {
          console.error('Error fetching products:', error);
          this.spinner.hide();
        }
      });
  }

  applyFilters() {
    this.products = this.products.filter(product =>
      (!this.filters.id || product.id.toString().includes(this.filters.id)) &&
      (!this.filters.name || product.name.toLowerCase().includes(this.filters.name.toLowerCase())) &&
      (!this.filters.brand || product.brand.toLowerCase().includes(this.filters.brand.toLowerCase())) &&
      (!this.filters.pharmaName || product.pharmaName.toLowerCase().includes(this.filters.pharmaName.toLowerCase())) &&
      (!this.filters.expiryStart || new Date(product.batches[0]?.expiryDate) >= new Date(this.filters.expiryStart)) &&
      (!this.filters.expiryEnd || new Date(product.batches[0]?.expiryDate) <= new Date(this.filters.expiryEnd))
    );
  }

  updateFilters(key: string, value: string) {
    this.filters[key] = value;
    this.updateQueryParams();
  }

  onPageChange(event: any) {
    this.page = event.first / event.rows;
    this.rows = event.rows;
    this.updateQueryParams();
  }

  updateQueryParams() {
    this.router.navigate([], {
      queryParams: { ...this.filters, page: this.page, rows: this.rows },
      queryParamsHandling: 'merge'
    });
  }
}
