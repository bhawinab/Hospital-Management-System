import { Injectable } from '@nestjs/common';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { UpdatePrescriptionDto } from './dto/update-prescription.dto';
import { SharedService } from '../shared/shared.service';
import { AppointmentStatus, BeforeOrAfterFood, Prisma } from '@prisma/client';

@Injectable()
export class PrescriptionsService {
  constructor(private prisma: SharedService) {}
  async create(createPrescriptionDto: CreatePrescriptionDto) {
    // Start a transaction
    return this.prisma.$transaction(async (prisma) => {
      // Delete associated medications first
      await prisma.medication.deleteMany({
        where: {
          prescriptions: {
            appointmentId: createPrescriptionDto.appointmentId,
          },
        },
      });

      // Delete the prescription if it exists
      await prisma.prescription.deleteMany({
        where: {
          appointmentId: createPrescriptionDto.appointmentId,
        },
      });

      await prisma.appointment.update({
        where: {
          id: createPrescriptionDto.appointmentId,
        },
        data: {
          status: AppointmentStatus.Completed,
        },
      });

      // Create the new prescription along with its medications
      return prisma.prescription.create({
        data: {
          appointmentId: createPrescriptionDto.appointmentId,
          createdDate: new Date(createPrescriptionDto.createdDate),
          notes: createPrescriptionDto.notes,
          presentMedicalHistory: createPrescriptionDto.presentMedicalHistory,
          diagnosis: createPrescriptionDto.diagnosis,
          medication: {
            create: createPrescriptionDto.medication.map((med) => ({
              dose: med.dose,
              timing: med.timing,
              beforeOrAfterFood: med.beforeOrAfterFood,
              quantity: med.quantity,
              days: med.days,
              name: {
                connect: {
                  id: med.productId,
                },
              },
            })),
          },
        },
      });
    });
  }

  findAll() {
    return `This action returns all prescriptions`;
  }

  findOne(id: number) {
    return `This action returns a #${id} prescription`;
  }

  update(id: number, updatePrescriptionDto: UpdatePrescriptionDto) {
    return `This action updates a #${id} prescription`;
  }

  remove(id: number) {
    return `This action removes a #${id} prescription`;
  }

  async printPrescription(id: number) {
    const prescription = await this.prisma.prescription.findUnique({
      where: {
        appointmentId: id,
      },
      select: {
        createdDate: true,
        notes: true,
        presentMedicalHistory :true,
        diagnosis:true,
        medication: {
          select: {
            dose: true,
            timing: true,
            beforeOrAfterFood: true,
            quantity: true,
            days: true,
            name: {
              select: {
                name: true,
                brand: true,
              },
            },
          },
        },
        appointment: {
          select: {
            bp: true,
            heartRate: true,
            temperature: true,
            weight: true,
            respiratoryRate: true,
            sp02: true,
            physician : {
              select: {
                name: true,
                id: true,
                licenseNumber: true,
                qualification: true,
                specialization: true
              },
            },
            patient: {
              select: {
                firstName: true,
                lastName: true,
                dateOfBirth: true,
                gender: true,
                id: true,
                pastMedicalHistory:true
              },
            },
          },
        },
      },
    });

    const htmltemplate = await this.prisma.printTemplate.findMany({
      where: {
        isDefault: true,
        active: true,
        type: 'PRESCRIPTION',
      },
      select: {
        htmlContent: true,
      },
      take: 1,
    });

    if (htmltemplate.length == 0) {
      return null;
    }
    const templateSplit = htmltemplate[0].htmlContent.split('@LOOP');
    const header = templateSplit[0];
    const loop = templateSplit[1];
    let printHeader = '';
    let printLoop = '';
    const logo = await this.prisma.configuration.findFirst({
      where: {
        key: 'LOGO',
      },
      select: {
        value: true,
      },
    });

    printHeader = header
      .replace(
        '@PATIENT_NAME',
        prescription?.appointment?.patient?.firstName
          ? `${prescription?.appointment?.patient?.firstName + ' ' + prescription?.appointment?.patient?.lastName}`
          : '',
      )
      .replace('@DATE', prescription?.createdDate?.toDateString() || '')
      .replace(
        '@AGE',
        prescription?.appointment?.patient?.dateOfBirth
          ? (
              new Date().getFullYear() -
              prescription?.appointment?.patient?.dateOfBirth.getFullYear()
            ).toString()
          : '',
      )
      .replace('@SEX', prescription?.appointment?.patient?.gender || '')
      .replace('@MRN', prescription?.appointment?.patient?.id.toString() || '')
      .replace('@BP', prescription?.appointment?.bp || '')
      .replace('@HR', prescription?.appointment?.heartRate || '')
      .replace('@TEMP', prescription?.appointment?.temperature || '')
      .replace('@WEIGHT', prescription?.appointment?.weight.toString() || '')
      .replace('@RESP_RATE', prescription?.appointment?.respiratoryRate || '')
      .replace('@WEIGHT', prescription?.appointment?.weight.toString() || '')
      .replace('@SPO2', prescription?.appointment?.sp02 || '')
      .replace('@APPOINTMENT_ID', id.toString() || '')
      .replace('@KC_O', prescription?.appointment?.patient?.pastMedicalHistory?.toString() || '')
      .replace('@DIAGNOSIS', prescription?.diagnosis?.toString() || '')
      .replace('@NOTE', prescription?.notes?.toString() || '')
      .replace('@LOGO', logo?.value || '');

      prescription?.medication.forEach((med, i) => {
        printLoop += loop
          .replace('@SNO', (i + 1).toString())
          .replace('@DRUG', med?.name?.brand )
          .replace('@DOSE', med?.dose)
          .replace('@BRAND', med?.name?.name)
          .replace('@DAYS', med?.days.toString())
          .replace('@MORNING', med?.timing?.includes('MORNING') ? 'YES' : 'NO')
          .replace(
            '@AFTERNOON',
            med?.timing?.includes('AFTERNOON') ? 'YES' : 'NO',
          )
          .replace('@NIGHT', med?.timing?.includes('NIGHT') ? 'YES' : 'NO')
          .replace(
            '@BEFORE',
            med?.beforeOrAfterFood == BeforeOrAfterFood.BEFORE ? 'YES' : 'NO',
          )
          .replace(
            '@TIMING',
            med?.beforeOrAfterFood == BeforeOrAfterFood.BEFORE ? 'BEFORE' : 'AFTER',
          )
          .replace(
            '@AFTER',
            med?.beforeOrAfterFood == BeforeOrAfterFood.AFTER ? 'YES' : 'NO',
          );
      });

      let footer = templateSplit[2].replace('@NOTE', prescription?.notes?.toString() || '')
      .replace('@PHYSICIAN_NAME', prescription?.appointment?.physician?.name || '')
      .replace('@PHYSICIAN_ID', prescription?.appointment?.physician?.id.toString() || '')
      .replace('@PHYSICIAN_LICENSE', prescription?.appointment?.physician?.licenseNumber || '')
      .replace('@PHYSICIAN_QUALIFICATION', prescription?.appointment?.physician?.qualification || '')
      .replace('@PHYSICIAN_SPECIALIZATION', prescription?.appointment?.physician?.specialization || '');
  
      return {
        html: printHeader + printLoop + footer,
      };
    }
  }
