import { Injectable } from '@nestjs/common';
import { AppointmentStatus } from '@prisma/client';
import { SharedService } from '../shared/shared.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: SharedService) {}
  async getTodaysStats() {
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    const appointmentsToday = await this.prisma.appointment.count({
      where: {
        appointmentDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    const patients = await this.prisma.patient.count();
    const lowStockCount = await this.prisma.product.count({
      where: {
        canAlert: true,
        batches: {
          some: {
            quantity: {
              lt: 10,
            },
          },
        },
      },
    });

    // Example static values for new appointments, new patients, etc.
    const newAppointments = 4;
    const newPatients = 12;
    const medicationsInStock = await this.prisma.product.count();
    const totalRevenueResult = await this.prisma.transaction.aggregate({
      _sum: {
        totalAmount: true,
      },
    });
    const totalRevenue = totalRevenueResult._sum.totalAmount;

    const revenueIncrease = 0.15;

    return {
      appointmentsToday,
      newAppointments,
      patients,
      newPatients,
      medicationsInStock,
      lowStockCount,
      totalRevenue,
      revenueIncrease,
    };
  }

  async getUpcomingAppointments() {
    return this.prisma.appointment.findMany({
      where: {
        status: AppointmentStatus.Pending,
      },
      orderBy: {
        appointmentDate: 'asc',
      },
      include: {
        patient: true,
        physician: true,
      },
    });
  }

  async getLowStockAlerts() {
    return this.prisma.product.findMany({
      where: {
        canAlert: true,
        batches: {
          some: {
            quantity: {
              lt: 10,
            },
          },
        },
      },
      include: {
        batches: true,
      },
    });
  }

  async getPatientDemographics() {
    const demographics = await this.prisma.patient.groupBy({
      by: ['gender'],
      _count: {
        gender: true,
      },
    });

    const labels = demographics.map((d) => d.gender);
    const data = demographics.map((d) => d._count.gender);

    return { labels, data };
  }
  getExpiringMedications()
  {
    return this.prisma.product.findMany({
      where: {
        batches: {
          some: {
            quantity:{
              gt: 0,
            },
            isDeleted: false,
            expiryDate: {
              lte: new Date(new Date().setMonth(new Date().getMonth() + 1)),
            },
          },
        },
      },
      include: {
        batches: {
          where: {
            expiryDate: {
              lte: new Date(new Date().setMonth(new Date().getMonth() + 1)),
            },
          },
        },
      },
    });
  }
}
