import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { BedService } from './bed.service';

@Controller('bed')
export class BedController {
  constructor(private readonly bedService: BedService) {}

  @Get('floors')
  getFloors() {
    return this.bedService.getFloors();
  }
  @Post('floors')
  createFloor(@Body() floor: any) {
    return this.bedService.createFloor(floor);
  }
  @Get('wards')
  getWards() {
    return this.bedService.getWards();
  }
  @Post('wards')
  createWard(@Body() ward: any) {
    return this.bedService.createWard(ward);
  }
  @Put('wards/:id')
  updateWard(
    @Param('id') id: number,
    @Body() ward: any) {
    return this.bedService.updateWard(id,ward);
  }
  @Delete('wards')
  deleteWard(@Body() ward: number) {
    return this.bedService.deleteWard(ward);
  }
  @Get('bed-types')
  getBedTypes() {
    return this.bedService.getBedTypes();
  }
  @Post('bed-types')
  createBedType(@Body() bedType: any) {
    return this.bedService.createBedType(bedType);
  }
  @Put('bed-types/:id')
  updateBedType(
    @Param('id') id: number,
    @Body() bedType: any) {
    return this.bedService.updateBedType(id,bedType);
  }
  @Delete('bed-types')
  deleteBedType(@Body() bedType: number) {
    return this.bedService.deleteBedType(bedType);
  }
  @Get()
  getBeds() {
    return this.bedService.getBeds();
  }
  @Post()
  createBed(@Body() bed: any) {
    return this.bedService.createBed(bed);
  }
  @Put(':id')
  updateBed(
    @Param('id') id: number,
    @Body() bed: any) {
    return this.bedService.updateBed(id,bed);
  }
  @Delete()
  deleteBed(@Body() bed: number) {
    return this.bedService.deleteBed(bed);
  }
}
