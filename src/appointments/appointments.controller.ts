// appointments/appointments.controller.ts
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
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { ApiTags, ApiResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { Appointment, Prisma } from '@prisma/client';

@ApiTags('Appointments')
@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Get('patient/:id/history')
  getPatientHistory(@Param('id') id: number) {
    return this.appointmentsService.getPatientHistory(id);
  }

  @ApiOperation({ summary: 'Create a new appointment' })
  @ApiResponse({ status: 201, description: 'Appointment created successfully' })
  @Post()
  create(@Body() createAppointmentDto: Prisma.AppointmentCreateInput) {
    return this.appointmentsService.create(createAppointmentDto);
  }

  @ApiOperation({ summary: 'Get all appointments with pagination' })
@ApiResponse({ status: 200, description: 'Paginated list of appointments' })
@ApiQuery({ name: 'skip', type: Number, required: false, description: 'Skip number (default: 0)' })
@ApiQuery({ name: 'limit', type: Number, required: false, description: 'Items per page (default: 10)' })
@Get()
findAll(
  @Query('skip') page: string = '0',
  @Query('limit') limit: string = '10',
) {
  const skip = parseInt(page, 10) || 0;
  const pageSize = parseInt(limit, 10) || 10;
  return this.appointmentsService.findAll(skip, pageSize);
}

  @Get('search')
  searchAppointments() {
    return this.appointmentsService.searchAppointments();
  }

  @ApiOperation({ summary: 'Get appointments for today' })
  @ApiResponse({ status: 200, description: 'List of appointments for today' })
  @Get('today')
  getTodaysAppointments() {
    return this.appointmentsService.getTodaysAppointments();
  }

  @Get(':id/medication')
  getPatientMedication(@Param('id') id: number) {
    return this.appointmentsService.getPatientMedication(id);
  }
  @ApiOperation({ summary: 'Get a specific appointment by ID' })
  @ApiResponse({ status: 200, description: 'Appointment details' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  @Get(':id/detail')
  findDetails(@Param('id', ParseIntPipe) id: number) {
    return this.appointmentsService.find(id);
  }

  @ApiOperation({ summary: 'Get a specific appointment by ID' })
  @ApiResponse({ status: 200, description: 'Appointment details' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.appointmentsService.findOne(id);
  }

  @ApiOperation({ summary: 'Update an appointment by ID' })
  @ApiResponse({ status: 200, description: 'Appointment updated successfully' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  @Put(':id/patient/:patientId/physician/:physicianId')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Param('patientId', ParseIntPipe) patientId: number,
    @Param('physicianId', ParseIntPipe) physicianId: number,
    @Body() updateAppointmentDto: Prisma.AppointmentUpdateInput,
  ) {
    return this.appointmentsService.update(
      id,
      patientId,
      physicianId,
      updateAppointmentDto,
    );
  }

  @ApiOperation({ summary: 'Delete an appointment by ID' })
  @ApiResponse({ status: 204, description: 'Appointment deleted successfully' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.appointmentsService.remove(id);
  }

  @ApiOperation({ summary: 'Get paginated appointments' })
  @ApiResponse({ status: 200, description: 'Paginated list of appointments' })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Number of appointments to return',
    type: Number,
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    description: 'Offset for pagination',
    type: Number,
  })
  @Get()
  getPaginatedAppointments(
    @Query('limit') limit: number,
    @Query('offset') offset: number,
  ) {
    return this.appointmentsService.getPaginatedAppointments(limit, offset);
  }
}
