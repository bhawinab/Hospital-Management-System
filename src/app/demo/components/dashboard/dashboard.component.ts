import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Subscription, debounceTime } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { DashboardService } from 'src/app/demo/service/dashboard.service'; // Assuming this service will handle API calls
import { SharedService } from '../../service/shared.service';

interface Appointment {
  patient: {
    firstName: string;
    lastName: string;
  };
  appointmentDate: Date;
  status: string;
}

@Component({
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, OnDestroy {

  items!: MenuItem[];
  subscription!: Subscription;
  today = new Date();

  // Data variables
  appointmentsToday: number = 0;
  newAppointments: number = 0;
  patients: number = 0;
  newPatients: number = 0;
  medicationsInStock: number = 0;
  lowStockCount: number = 0;
  totalRevenue: number = 0;
  revenueIncrease: number = 0;
  appointments: Appointment[] = [];
  lowStockAlerts: any[] = [];
  patientDemographicsData: any;
  patientDemographicsOptions: any;
  chartData: any;
  chartOptions: any;
  expiringSoonMedications: any;

  constructor(
    private layoutService: LayoutService,
    private sharedService: SharedService,
    private dashboardService: DashboardService 
  ) {
    this.subscription = this.layoutService.configUpdate$
      .pipe(debounceTime(25))
      .subscribe((config) => {
        this.initChart();
      });
  }

  ngOnInit() {
    this.initChart();
    this.fetchDashboardData();

    this.items = [
      { label: 'Add New', icon: 'pi pi-fw pi-plus' },
      { label: 'Remove', icon: 'pi pi-fw pi-minus' }
    ];
  }

  fetchDashboardData() {
    // Fetch today's statistics
    this.dashboardService.getTodaysStats().subscribe((stats:any) => {
      this.appointmentsToday = stats.appointmentsToday;
      this.newAppointments = stats.newAppointments;
      this.patients = stats.patients;
      this.newPatients = stats.newPatients;
      this.medicationsInStock = stats.medicationsInStock;
      this.lowStockCount = stats.lowStockCount;
      this.totalRevenue = stats.totalRevenue;
      this.revenueIncrease = stats.revenueIncrease;
    });

    // Fetch upcoming appointments
    this.dashboardService.getUpcomingAppointments().subscribe((appointments:any) => {
      this.appointments = appointments;
    });

    // Fetch low stock alerts
    this.dashboardService.getLowStockAlerts().subscribe((alerts:any) => {
      this.lowStockAlerts = alerts;
    });

    // Fetch expiring medications
    this.dashboardService.getExpiringMedications().subscribe((medications:any) => {
      this.expiringSoonMedications = medications;
    });

    // Fetch patient demographics
    this.dashboardService.getPatientDemographics().subscribe((demographics:any) => {
      this.patientDemographicsData = {
        labels: demographics.labels,
        datasets: [{
          data: demographics.data,
          backgroundColor: [
            '#42A5F5', // Blue 
            '#FFA726', // Orange
            '#9CCC65', // Green 
          ],
          hoverBackgroundColor: [
            '#64B5F6',
            '#FFB74D',
            '#A5D6A7',
          ]
        }]
      };
    });
  }
  getProductURL(id:number){
    return this.sharedService.getProductLink(id);
  }

  initChart() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

    this.chartData = {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'First Dataset',
          data: [65, 59, 80, 81, 56, 55, 40],
          fill: false,
          backgroundColor: documentStyle.getPropertyValue('--bluegray-700'),
          borderColor: documentStyle.getPropertyValue('--bluegray-700'),
          tension: .4
        },
        {
          label: 'Second Dataset',
          data: [28, 48, 40, 19, 86, 27, 90],
          fill: false,
          backgroundColor: documentStyle.getPropertyValue('--green-600'),
          borderColor: documentStyle.getPropertyValue('--green-600'),
          tension: .4
        }
      ]
    };

    this.chartOptions = {
      plugins: {
        legend: {
          labels: {
            color: textColor
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: textColorSecondary
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false
          }
        },
        y: {
          ticks: {
            color: textColorSecondary
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false
          }
        }
      }
    };
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
