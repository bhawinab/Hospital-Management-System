import { Injectable } from '@nestjs/common';
import { SharedService } from '../shared/shared.service';

@Injectable()
export class TemplateService {
  constructor(private prisma: SharedService) {}

    getTemplate(){
        return this.prisma.printTemplate.findMany(
            {
                select:{
                    id:true,
                    title:true,
                    type:true,
                    isDefault:true,

                },
                orderBy:{
                    id:'desc'
                },
                where:{
                    active:true
                }
            }
        );
    }
    getTemplateById(id:number){
        return this.prisma.printTemplate.findUnique(
            {
                where:{
                    id:id
                }
            }
        );
    }
}
