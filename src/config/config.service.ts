import { Injectable } from '@nestjs/common';
import { SharedService } from '../shared/shared.service';

@Injectable()
export class ConfigService {
  private hospitalKeys = [
    'name',
    'address',
    'city',
    'state',
    'zipCode',
    'phoneNumber',
    'email',
    'timings',
  ];
  constructor(private prisma: SharedService) {}

  async getInvoiceNumberConfig() {
    const invoiceConfig = await this.getConfig('invoice_config');
    const invoiceNumber = await this.getConfig('invoice_number');
    const invoicePrefix = await this.getConfig('invoice_prefix');
    return {
      transaction: invoiceConfig.value,
      nextNumber: invoiceNumber.value,
      prefix: invoicePrefix.value,
    };
  }
  async updateInvoiceNumberConfig(config: any) {
    const invoice_config = await this.updateConfig({
      key: 'invoice_config',
      value: config.transaction,
    });
    const invoice_number = await this.updateConfig({
      key: 'invoice_number',
      value: config.nextNumber.toString(),
    });
    const invoice_prefix = await this.updateConfig({
      key: 'invoice_prefix',
      value: config.prefix,
    });
  }
  async updateInvoiceNumber() {
    const invoiceNumber = await this.getConfig('invoice_number');
    const nextNumber = parseInt(invoiceNumber.value) + 1;
    await this.updateConfig({
      key: 'invoice_number',
      value: nextNumber.toString(),
    });
    return nextNumber;
  }
  async getConfig(key: string) {
    return await this.prisma.configuration.findFirst({
      where: {
        key: key,
      },
    });
  }
  async updateConfig(config: any) {
    return await this.prisma.configuration.upsert({
      where: {
        key: config.key,
      },
      update: {
        value: config.value,
      },
      create: {
        key: config.key,
        value: config.value,
      },
    });
  }
  async getHospitalInfo(): Promise<Record<string, string>> {
    const configs = await this.prisma.configuration.findMany({
      where: { key: { in: this.hospitalKeys } },
    });

    return configs.reduce((info, config) => {
      info[config.key] = config.value;
      return info;
    }, {});
  }

  async upsertHospitalInfo(data: Record<string, string>): Promise<void> {
    const updates = this.hospitalKeys.map((key) => ({
      key,
      value: data[key] || '',
    }));

    await Promise.all(
      updates.map((update) =>
        this.prisma.configuration.upsert({
          where: { key: update.key },
          update: { value: update.value },
          create: { key: update.key, value: update.value },
        }),
      ),
    );
  }
  async upsertUpiInfo(data: Record<string, string>): Promise<void> {
    const upiId = await this.updateConfig({
      key: 'upiId',
      value: data.upiId,
    });
    const payeeName = await this.updateConfig({
      key: 'payeeName',
      value: data.payeeName,
    });

    return;
  }

  async getUpiInfo() {
    const upiId = await this.getConfig('upiId');
    const payeeName = await this.getConfig('payeeName');

    return {
      upiId: upiId?.value,
      payeeName: payeeName?.value,
    };
  }
}
