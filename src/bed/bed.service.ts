import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { SharedService } from '../shared/shared.service';

@Injectable()
export class BedService {
    constructor(private prisma:SharedService) {}

    getFloors() {
        return this.prisma.floor.findMany();
    }
    createFloor(floor:Prisma.FloorCreateInput){
        return this.prisma.floor.create({
            data:floor
        })
    }
    getWards() {
        return this.prisma.ward.findMany(
            {
                include:{
                    floor:true
                }
            }
        );
    }
    createWard(ward:Prisma.WardCreateInput){
        return this.prisma.ward.create({
            data:ward
        })
    }
    updateWard(id:number,ward:Prisma.WardUpdateInput){
        return this.prisma.ward.update({
            where:{
                id:id
            },
            data:ward
        })
    }
    deleteWard(ward:number){
        return this.prisma.ward.delete({
            where:{
                id:ward
            }
        })
    }
    getBedTypes() {
        return this.prisma.bedType.findMany();
    }
    createBedType(bedType:Prisma.BedTypeCreateInput){
        return this.prisma.bedType.create({
            data:bedType
        })
    }
    updateBedType(id:number,bedType:Prisma.BedTypeUpdateInput){
        return this.prisma.bedType.update({
            where:{
                id:id
            },
            data:bedType
        })
    }
    deleteBedType(bedType:number){
        return this.prisma.bedType.delete({
            where:{
                id:bedType
            }
        })
    }
    getBeds() {
        return this.prisma.bed.findMany(
            {
                include:{
                    bedType:true,
                    ward:true
                }
            }
        );
    }
    createBed(bed:Prisma.BedCreateInput){
        return this.prisma.bed.create({
            data:bed
        })
    }
    updateBed(id:number,bed:Prisma.BedUpdateInput){
        return this.prisma.bed.update({
            where:{
                id:id
            },
            data:bed
        })
    }
    deleteBed(bed:number){
        return this.prisma.bed.delete({
            where:{
                id:bed
            }
        })
    }
    

}
