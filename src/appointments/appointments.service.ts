// appointments/appointments.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { SharedService } from '../shared/shared.service';
import { Prisma } from '@prisma/client';
import { UploadFilesDto } from './dto/upload-files.dto';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: SharedService) {}

  async create(createAppointmentDto: Prisma.AppointmentCreateInput) {
    return this.prisma.appointment.create({
      data: createAppointmentDto,
    });
  }

  async findAll(skip: number = 0, limit: number = 10) {

    const [appointments, total] = await Promise.all([
      this.prisma.appointment.findMany({
        skip,
        take: limit,
        include: {
          patient: {
            select: {
              firstName: true,
              lastName: true,
              id: true,
            }
          },
          physician: {
            select: {
              name: true,
              id: true,
            },
          }
        },
        orderBy: {
          appointmentDate: 'desc',
        },
      }),
      this.prisma.appointment.count(),
    ]);
  
    return {
      data: appointments,
      meta: {
        total,
        skip,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async searchAppointments() {
    return this.prisma.appointment.findMany({
      select: {
        id: true,
        appointmentDate: true,
        patient: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async getTodaysAppointments() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set time to midnight

    return this.prisma.appointment.findMany({
      where: {
        appointmentDate: {
          gte: today,
          lt: new Date(today.getTime() + 24 * 60 * 60 * 1000), // Compare to tomorrow's midnight
        },
      },
      include: {
        patient: true,
        physician: true,
        Prescription: true, // Include prescription if it exists
      },
    });
  }

  async findOne(id: number) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        physician: {
          select: {
            name: true,
            id: true,
          },
        },
        Prescription: {
          include: {
            medication: true,
          },
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    return appointment;
  }
  async find(id: number) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        physician: {
          select: {
            name: true,
            id: true,
          },
        },
        Prescription: {
          include: {
            medication: {
              select: {
                id: true,
                beforeOrAfterFood: true,
                dose: true,
                timing: true,
                quantity: true,
                days: true,
                name: {
                  select:{
                    name:true,
                    brand:true,
                    pharmaName:true
                  }
                }
              },
            }
          },
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    return appointment;
  }

  async update(
    id: number,
    patientId: number,
    physicianId: number,
    updateAppointmentDto: Prisma.AppointmentUpdateInput,
  ) {
    const existingAppointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!existingAppointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        patient: {
          connect: {
            id: +patientId,
          },
        },
        physician: {
          connect: {
            id: +physicianId,
          },
        },
        ...updateAppointmentDto,
      },
    });
  }

  async remove(id: number) {
    const deletedAppointment = await this.prisma.appointment.delete({
      where: { id },
    });

    if (!deletedAppointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }
    return;
  }

  async getPaginatedAppointments(limit: number, offset: number) {
    return this.prisma.appointment.findMany({
      take: limit,
      skip: offset,
      include: {
        patient: true,
        physician: true,
        Prescription: true,
      },
    });
  }
  async getPatientHistory(patientId: number) {
    return this.prisma.appointment.findMany({
      where: {
        patientId: +patientId,
      },
      include: {
        physician: {
          select: {
            name: true,
            id: true,
          },
        },
        Prescription: {
          select: {
            notes: true,
          },
        },
      },
    });
  }

  async getPatientMedication(appointmentId: number) {
    return this.prisma.prescription.findUnique({
      where: {
        appointmentId: +appointmentId,
      },
      include: {
        medication: true,
      },
    });
  }
}
