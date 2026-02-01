import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { SharedService } from '../shared/shared.service';

@Injectable()
export class ChargeService {
    constructor(private prisma:SharedService) {}
    findAll(){
        return this.prisma.charge.findMany(
            {
                include: {
                    category: true,
                    unitType: true
                }
            }
        );
    }
    findOne(id:number){
        return this.prisma.charge.findUnique({
            where: {id}
        });
    }
    create(data:any){
        return this.prisma.charge.create({
            data
        });
    }
    update(id:number,data:any){
        return this.prisma.charge.update({
            where: {id},
            data
        });
    }
    remove(id:number){
        return this.prisma.charge.delete({
            where: {id}
        });
    }
    findAllByAppointment(appointmentId:number){
        return this.prisma.patientCharge.findMany({
            where: {
                appointmentId
            },
            include: {
                charge: {
                    select:{
                        name:true,
                    }
                }
            }
        });
    }
    createForAppointment(appointmentId:number , data:Prisma.PatientChargeCreateInput){
        return this.prisma.patientCharge.create({
            data
        });
    }
    removePatientCharge(id:number){
        return this.prisma.patientCharge.delete({
            where: {id}
        });
    }

    async appointmentChargePrint(appointmentId:number){
        let patientCharge = await this.prisma.patientCharge.findMany({
            where: {
                appointmentId
            },
            include: {
                charge: {
                    select:{
                        name:true
                    }
                },
                patient: true
            }
        });

        let htmltemplate = await this.prisma.printTemplate.findMany({
            where: {
                isDefault: true,
                active: true,
                type: 'CHARGE',
            },
            select:{
                htmlContent:true
            },
            take: 1,
        })

        let templateSplit = htmltemplate[0].htmlContent.split('@LOOP');
        let header = templateSplit[0];
        let loop = templateSplit[1];
        let printHeader = '';
        let printLoop = '';
        let logo = await this.prisma.configuration.findFirst({
            where:{
                key:'LOGO'
            },
            select:{
                value:true
            }
        });

        printHeader = header.replace('@PATIENT_NAME',patientCharge[0]?.patient?.firstName ? `${patientCharge[0]?.patient?.firstName + ' ' + patientCharge[0]?.patient?.lastName}` : '')
        .replace('@DATE',new Date().toDateString())
        .replace('@AGE',patientCharge[0]?.patient?.dateOfBirth ? (new Date().getFullYear() - patientCharge[0]?.patient?.dateOfBirth.getFullYear()).toString() : '')
        .replace('@SEX',patientCharge[0]?.patient.gender || '')
        .replace('@MRN',patientCharge[0]?.patient.id.toString() || '')
        .replace('@LOGO',logo.value || '');

        patientCharge.forEach((charge,i) => {
            printLoop += loop.replace('@SNO',(i+1).toString())
            .replace('@CHARGE',charge.charge.name)
            .replace('@AMOUNT',charge.amount.toString())
        }
        );

        return {
            html : printHeader + printLoop + templateSplit[2]
        };
    }
}
