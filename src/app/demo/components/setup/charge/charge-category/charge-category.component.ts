import { Component } from '@angular/core';
import { ChargeService } from 'src/app/demo/service/charge.service';
import { SpinnerService } from 'src/app/demo/service/spinner.service';
interface ChargeCategory {
  id?: string;
  name: string;
  description: string;
}
@Component({
  selector: 'app-charge-category',
  templateUrl: './charge-category.component.html',
  styleUrl: './charge-category.component.scss'
})
export class ChargeCategoryComponent {
  categories: ChargeCategory[];
  displayNewCategoryDialog: boolean = false;
  newCategory: ChargeCategory;

  constructor(private chargeService: ChargeService,private spinner:SpinnerService) {
  }

  ngOnInit() {
    this.getCategories();
  }
  getCategories() {
    this.spinner.show();
    return this.chargeService.getChargeCategory().subscribe((data: any) => {
      this.categories = data;
      this.spinner.hide();
    }
    );
  }
  openNewCategoryDialog() {
    this.newCategory = { name: '',description: '' };
    this.displayNewCategoryDialog = true;
  }

  hideDialog() {
    this.displayNewCategoryDialog = false;
  }
  saveNewCategory() {
    this.spinner.show();
    if (this.newCategory.id) {
      this.chargeService.updateChargeCategory(this.newCategory.id,this.newCategory).subscribe((data: any) => {
        this.getCategories();
        this.displayNewCategoryDialog = false;
        this.spinner.hide();
      });
    }
    else {
      this.chargeService.createChargeCategory(this.newCategory).subscribe((data: any) => {
        this.getCategories();
        this.displayNewCategoryDialog = false;
        this.spinner.hide();
      });
    }
  }
  deleteCategory(category: ChargeCategory) {
    this.chargeService.deleteChargeCategory(category.id).subscribe((data: any) => {
      this.getCategories();
    });
  }
  editCategory(category: ChargeCategory) {
    this.newCategory = { ...category };
    this.displayNewCategoryDialog = true;
  }

}
