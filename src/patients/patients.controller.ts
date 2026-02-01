import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { ApiTags, ApiResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { Prisma } from '@prisma/client';

@ApiTags('Patients') // Swagger tag for grouping patient-related endpoints
@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @ApiOperation({ summary: 'Get patients with pagination and sorting' })
  @ApiResponse({ status: 200, description: 'Paginated list of patients.' })
  @ApiQuery({ name: 'page', required: true, type: Number, description: 'Page number (starting from 1)' })
  @ApiQuery({ name: 'limit', required: true, type: Number, description: 'Number of items per page' })
  @ApiQuery({ name: 'sortField', required: false, type: String, description: 'Field to sort by (e.g., "firstName")' })
  @ApiQuery({ name: 'sortOrder', required: false, type: String, description: 'Sort order ("asc" or "desc")' })
  @Get('lazy')
  findAllLazy(
    @Query('page', ParseIntPipe) page: number,
    @Query('limit', ParseIntPipe) limit: number,
    @Query('sortField') sortField?: string,
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
  ) {
    return this.patientsService.findAllLazy(page, limit, sortField, sortOrder);
  }


  @ApiOperation({ summary: 'Create a new patient' })
  @ApiResponse({ status: 201, description: 'Patient created successfully.' })
  @Post()
  create(@Body() createPatientDto: Prisma.PatientCreateInput) {
    return this.patientsService.create(createPatientDto);
  }

  @ApiOperation({ summary: 'Get all patients' })
  @ApiResponse({ status: 200, description: 'List of patients.' })
  @Get()
  findAll() {
    return this.patientsService.findAll();
  }

  @ApiOperation({ summary: 'Get a patient by ID' })
  @ApiResponse({ status: 200, description: 'Patient details.' })
  @ApiResponse({ status: 404, description: 'Patient not found.' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.patientsService.findOne(id);
  }

  @ApiOperation({ summary: 'Update a patient by ID' })
  @ApiResponse({ status: 200, description: 'Patient updated successfully.' })
  @ApiResponse({ status: 404, description: 'Patient not found.' })
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePatientDto: Prisma.PatientUpdateInput,
  ) {
    return this.patientsService.update(id, updatePatientDto);
  }

  @ApiOperation({ summary: 'Delete a patient by ID' })
  @ApiResponse({ status: 204, description: 'Patient deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Patient not found.' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    try{
      let patient = this.patientsService.remove(id);
      return patient;
    }catch(e){
      return e.message;
    }
  }
  @Get(':patientId/appointments') // Endpoint for fetching appointments
  async getAppointmentsForPatient(
    @Param('patientId', ParseIntPipe) patientId: number,
  ) {
    return this.patientsService.getAppointmentsForPatient(patientId);
  }

  
  @ApiOperation({ summary: 'Add past medical history for a patient' })
  @ApiResponse({ status: 201, description: 'Past medical history added successfully.' })
  @Post(':patientId/past-medical-history') 
  async addPastMedicalHistory(
    @Param('patientId', ParseIntPipe) patientId: number,
    @Body() pastMedicalHistory: any,
  ) {
    return this.patientsService.addPastMedicalHistory(patientId, pastMedicalHistory);
  }

  @Get(':patientId/prescriptions') // Endpoint for fetching prescriptions
  async getPrescriptionsForPatient(
    @Param('patientId', ParseIntPipe) patientId: number,
  ) {
    return this.patientsService.getPrescriptionsForPatient(patientId);
  }
  @Get('phone/:phone') // Endpoint for fetching patient by phone number
  async getPatientByPhone(@Param('phone') phone: string) {
    return this.patientsService.getPatientByPhone(phone);
  }
}
