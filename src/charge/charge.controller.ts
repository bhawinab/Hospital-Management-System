import {
  Body,
  Controller,
  Get,
  Param,
  Delete,
  Post,
  Put,
} from '@nestjs/common';
import { ChargeService } from './charge.service';
import { CreateChargeDto } from './dto/CreateChargeDto';
import { UpdateChargeDto } from './dto/UpdateChargeDto';
import { ChargeCategoryService } from './charge-category/charge-category.service';
import {
  CreateChargeCategoryDto,
  UpdateChargeCategoryDto,
} from './dto/charge.dto';
import { UnitTypeService } from './unit-type/unit-type.service';
import { Prisma } from '@prisma/client';

@Controller('charge')
export class ChargeController {
  constructor(
    private readonly chargeService: ChargeService,
    private readonly chargeCategoryService: ChargeCategoryService,
    private readonly unitService: UnitTypeService,
  ) {}

  
  @Get('categories')
  async findAllCategories() {
    return this.chargeCategoryService.findAll();
  }

  @Get('categories/:id')
  async findOneCategory(@Param('id') id: string) {
    return this.chargeCategoryService.findOne(+id);
  }

  @Post('categories')
  async createCategory(
    @Body() createChargeCategoryDto: CreateChargeCategoryDto,
  ) {
    return this.chargeCategoryService.create(createChargeCategoryDto);
  }

  @Put('categories/:id')
  async updateCategory(
    @Param('id') id: string,
    @Body() updateChargeCategoryDto: UpdateChargeCategoryDto,
  ) {
    return this.chargeCategoryService.update(+id, updateChargeCategoryDto);
  }

  @Delete('categories/:id')
  async removeCategory(@Param('id') id: string) {
    return this.chargeCategoryService.remove(+id);
  }

  //unit endpoints
  @Get('units')
  async findAllUnits() {
    return this.unitService.findAllUnits();
  }

  @Get('units/:id')
  async findOneUnit(@Param('id') id: string) {
    return this.unitService.findOneUnit(+id);
  }

  @Post('units')
  async createUnit(@Body() createChargeDto: CreateChargeDto) {
    return this.unitService.createUnit(createChargeDto);
  }

  @Put('units/:id')
  async updateUnit(
    @Param('id') id: string,
    @Body() updateChargeDto: UpdateChargeDto,
  ) {
    return this.unitService.updateUnit(+id, updateChargeDto);
  }

  @Delete('units/:id')
  async removeUnit(@Param('id') id: string) {
    return this.unitService.removeUnit(+id);
  }

  //Print
  @Get('appointment/:id/print')
  async print(@Param('id') id: string) {
    return this.chargeService.appointmentChargePrint(+id);
  }

  // Charge endpoints

  @Get()
  async findAll() {
    return this.chargeService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.chargeService.findOne(+id);
  }

  @Post()
  async create(@Body() createChargeDto: CreateChargeDto) {
    return this.chargeService.create(createChargeDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateChargeDto: UpdateChargeDto,
  ) {
    return this.chargeService.update(+id, updateChargeDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.chargeService.remove(+id);
  }
  @Get('appointment/:appointmentId')
  async findAllByAppointment(@Param('appointmentId') appointmentId: string) {
    return this.chargeService.findAllByAppointment(+appointmentId);
  }

  @Post('appointment/:appointmentId')
  async createForAppointment(
    @Param('appointmentId') appointmentId: string,
    @Body() createChargeDto: Prisma.PatientChargeCreateInput,
  ) {
    return this.chargeService.createForAppointment(
      +appointmentId,
      createChargeDto,
    );
  }

  @Delete('appointment/:chargeId')
  async removeCharge(@Param('chargeId') chargeId: string) {
    return this.chargeService.removePatientCharge(+chargeId);
  }
}
