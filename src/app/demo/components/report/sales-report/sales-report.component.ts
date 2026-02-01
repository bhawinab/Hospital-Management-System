import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { TransactionService } from 'src/app/demo/service/transaction.service';
import { format } from 'date-fns';
import { ChartData } from 'chart.js';
interface InventoryItem {
  productName: string;
  soldQuantity: number;
  sales: number;
  expiredQuantity: number;
  loss: number;
}


@Component({
  selector: 'app-sales-report',
  templateUrl: './sales-report.component.html',
  styleUrl: './sales-report.component.scss'
})
export class SalesReportComponent {
  months: { label: string, value: number }[] = [
    { label: 'January', value: 1 },
    { label: 'February', value: 2 },
    { label: 'March', value: 3 },
    { label: 'April', value: 4 },
    { label: 'May', value: 5 },
    { label: 'June', value: 6 },
    { label: 'July', value: 7 },
    { label: 'August', value: 8 },
    { label: 'September', value: 9 },
    { label: 'October', value: 10 },
    { label: 'November', value: 11 },
    { label: 'December', value: 12 }
  ];

  selectedMonth: number | null = null;
  profitLossChartData: ChartData<'bar'> = {
    labels: ['Profit', 'Loss due to Expired Products'],
    datasets: [
      {
        label: 'Amount',
        data: [0, 0], // Initial data, will be updated on month change
        backgroundColor: ['#42A5F5', '#FFA726']
      }
    ]
  };
  inventoryData: InventoryItem[] = [];

  constructor() {}

  ngOnInit(): void {
    // Initial data load for the current month
    this.loadReportData(new Date().getMonth() + 1);
  }

  onMonthChange(event: any): void {
    this.loadReportData(event.value);
  }

  loadReportData(month: number): void {
    // Mock data for demonstration, replace with real API calls
    const mockData = {
      profit: Math.floor(Math.random() * 10000),
      lossDueToExpired: Math.floor(Math.random() * 1000),
      inventoryAnalysis: [
        { productName: 'Product A', soldQuantity: 50, sales: 500, expiredQuantity: 5, loss: 50 },
        { productName: 'Product B', soldQuantity: 30, sales: 300, expiredQuantity: 2, loss: 20 },
        { productName: 'Product C', soldQuantity: 20, sales: 200, expiredQuantity: 1, loss: 10 }
      ]
    };

    this.profitLossChartData.datasets[0].data = [mockData.profit, mockData.lossDueToExpired];
    this.inventoryData = mockData.inventoryAnalysis;
  }

}
