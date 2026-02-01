import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PrescriptionService } from 'src/app/demo/service/prescription.service';
import { TransactionService } from 'src/app/demo/service/transaction.service';

interface TransactionItem {
  productName: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

interface Transaction {
  invoiceNumber: string;
  customerName: string;
  invoiceDate: Date;
  totalAmount: number;
  transactionType: string;
  notes: string;
  items: TransactionItem[];
  id: string;
}

@Component({
  selector: 'app-view-transaction',
  templateUrl: './view-transaction.component.html',
  styleUrls: ['./view-transaction.component.scss']
})
export class ViewTransactionComponent implements OnInit {
  transaction: Transaction | null = null;

  constructor(
    private route: ActivatedRoute,
    private transactionService: TransactionService,
    private prescriptionService: PrescriptionService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTransaction(id);
    }
  }

  loadTransaction(id: string): void {
    this.transactionService.getTransactionsById(id).subscribe((data: Transaction) => {
      this.transaction = data;
    });
  }

  calculateTotal(): number {
    return this.transaction?.items.reduce((total, item) => total + item.amount, 0) || 0;
  }
  print(){

    this.transactionService.printTransaction(this.transaction?.id || '').subscribe((data: any) => {
        this.prescriptionService.openPrint(data);
        });

  }

}
