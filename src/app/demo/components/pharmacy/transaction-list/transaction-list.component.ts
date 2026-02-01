import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TransactionService } from 'src/app/demo/service/transaction.service';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.scss']
})
export class TransactionListComponent implements OnInit {
  transactions: any[] = [];

  constructor(
    private router: Router,
    private transactionService: TransactionService
  ) { }

  ngOnInit(): void {
    this.fetchTransactions();
  }

  fetchTransactions() {
    this.transactionService.getTransactions()
      .subscribe((transactions: any[]) => {
        this.transactions = transactions;
      }, error => {
        console.error('Error fetching transactions:', error);
        // Handle error (e.g., display a message)
      });
  }

  navigateToNewTransaction() {
    this.router.navigate(['/pharmacy/transactions/new']);
  }

  viewTransactionDetails(transactionId: number) {
    this.router.navigate(['/pharmacy/transactions/view', transactionId]);
  }

  editTransaction(transactionId: number) {
    this.router.navigate(['/transactions', transactionId, 'edit']);
  }

  deleteTransaction(transactionId: number) {
    // Add your delete logic here
  }
}
