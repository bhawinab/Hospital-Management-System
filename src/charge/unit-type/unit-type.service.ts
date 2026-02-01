import { Injectable } from '@nestjs/common';
import { SharedService } from '../../shared/shared.service';

@Injectable()
export class UnitTypeService {
  constructor(private prisma: SharedService) {}

  findAllUnits() {
    return this.prisma.unitType.findMany();
  }

  findOneUnit(id: number) {
    return this.prisma.unitType.findUnique({
      where: { id },
    });
  }

  createUnit(data: any) {
    return this.prisma.unitType.create({
      data,
    });
  }

  updateUnit(id: number, data: any) {
    return this.prisma.unitType.update({
      where: { id },
      data,
    });
  }

  removeUnit(id: number) {
    return this.prisma.unitType.delete({
      where: { id },
    });
  }
}
