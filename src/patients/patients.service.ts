import { Injectable, NotFoundException } from '@nestjs/common';
import { SharedService } from '../shared/shared.service';
import { Prisma } from '@prisma/client';
import { AppointmentsService } from '../appointments/appointments.service';

@Injectable()
export class PatientsService {
  constructor(
    private prisma: SharedService,
    private appointmentsService: AppointmentsService,
  ) {}

  async findAllLazy(page: number,limit: number,sortField?: string,sortOrder?: 'asc' | 'desc')
  {
    const skip = (page - 1) * limit; 
    const orderBy = sortField ? { [sortField]: sortOrder } : undefined; 
    const [patients, totalRecords] = await Promise.all([
      this.prisma.patient.findMany({
        skip,
        take: limit,
        orderBy,
      }),
      this.prisma.patient.count(),
    ]);

    return {
      data: patients,
      totalRecords,
    };
  }


  async create(createPatientDto: Prisma.PatientCreateInput) {
    const { appointments, ...patientData } = createPatientDto;
    const patient = await this.prisma.patient.create({
      data: {
        ...patientData,
      },
    });

    const appointment = appointments[0];
    appointment.patientId = patient.id;
    await this.appointmentsService.create(appointment);
  }

  async findAll() {
    return this.prisma.patient.findMany();
  }

  async findOne(id: number) {
    const patient = await this.prisma.patient.findUnique({ where: { id } });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    return patient;
  }

  async update(id: number, updatePatientDto: Prisma.PatientUpdateInput) {
    const existingPatient = await this.prisma.patient.findUnique({
      where: { id },
    });

    if (!existingPatient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    return this.prisma.patient.update({
      where: { id },
      data: updatePatientDto,
    });
  }

  async remove(id: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: id },
      include: {
        appointments: {
          select: {
            id: true,
          },
        },
      },
    });
    if(patient.appointments.length > 0){
      throw new Error('Patient has appointments, cannot delete');
    }
    const deletedPatient = await this.prisma.patient.delete({
      where: { id },
    });
    return deletedPatient;
  }
  async getAppointmentsForPatient(patientId: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
      include: {
        appointments: {
          include: {
            physician: true,
          },
        },
      },
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${patientId} not found`);
    }

    return patient.appointments;
  }
  addPastMedicalHistory(patientId: number, pastMedicalHistory: any) {
    return this.prisma.patient.update({
      where: { id: patientId },
      data: {
        pastMedicalHistory: pastMedicalHistory.value,
      },
    });
  }

  async getPrescriptionsForPatient(patientId: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { id: patientId },
      include: {
        appointments: {
          include: {
            Prescription: true,
          },
        },
      },
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${patientId} not found`);
    }

    const prescriptions = patient.appointments.flatMap((appointment) =>
      appointment.Prescription ? [appointment.Prescription] : [],
    );

    return prescriptions;
  }
  getPatientByPhone(phone: string) {
    return this.prisma.patient.findMany({ where: { phoneNumber: phone } });
  }
}
