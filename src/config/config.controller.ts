import { Body, Controller, Get, Post, Put } from '@nestjs/common';
import { ConfigService } from './config.service';

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get('invoice')
  getInvoiceConfig() {
    return this.configService.getInvoiceNumberConfig();
  }
  @Put('invoice')
  async updateInvoiceConfig(@Body() config: any) {
    try {
      await this.configService.updateInvoiceNumberConfig(config);
      return { message: 'Invoice config updated successfully' };
    } catch (e) {
      return e.message;
    }
  }

  @Get('hospital')
  async getHospitalInfo() {
    return this.configService.getHospitalInfo();
  }

  @Post('hospital')
  async upsertHospitalInfo(@Body() body: Record<string, string>) {
    await this.configService.upsertHospitalInfo(body);
    return { message: 'Hospital information updated successfully!' };
  }

  @Post('upi')
  async upsertUpiInfo(@Body() body: Record<string, string>) {
    await this.configService.upsertUpiInfo(body);
    return { message: 'UPI information updated successfully!' };
  }

  @Get('upi')
  async getUpiInfo() {
    return this.configService.getUpiInfo();
  }
}
