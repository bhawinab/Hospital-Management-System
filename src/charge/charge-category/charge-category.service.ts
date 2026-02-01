import { Injectable } from '@nestjs/common';
import { SharedService } from '../../shared/shared.service';

@Injectable()
export class ChargeCategoryService {
  constructor(private prisma: SharedService) {}
  findAll() {
    return this.prisma.chargeCategory.findMany();
  }
  findOne(id: number) {
    return this.prisma.chargeCategory.findUnique({
      where: { id },
    });
  }
  create(data: any) {
    return this.prisma.chargeCategory.create({
      data,
    });
  }
  update(id: number, data: any) {
    return this.prisma.chargeCategory.update({
      where: { id },
      data,
    });
  }
  remove(id: number) {
    return this.prisma.chargeCategory.delete({
      where: { id },
    });
  }
}
