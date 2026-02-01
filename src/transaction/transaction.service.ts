import { Injectable } from '@nestjs/common';
import { ConfigService } from '../config/config.service';
import { SharedService } from '../shared/shared.service';

@Injectable()
export class TransactionService {
  constructor(
    private prisma: SharedService,
    private configService: ConfigService,
  ) {}

  getTransaction() {
    return this.prisma.transaction.findMany();
  }
  getTransactionById(id: number) {
    return this.prisma.transaction.findUnique({
      where: {
        id: +id,
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        items: {
          select: {
            id: true,
            productId: true,
            quantity: true,
            unitPrice: true,
            amount: true,
            discount: true,
            product: {
              select: {
                name: true,
                description: true,
              },
            },
          },
        },
      },
    });
  }
  async createTransaction(data: any) {
    //decrease the quantity of the product
    for (let i = 0; i < data.items.length; i++) {
      const product = await this.prisma.product.findUnique({
        include: {
          batches: true,
        },
        where: {
          id: data.items[i].productId,
        },
      });

      await this.prisma.batch.update({
        where: {
          id: product.batches[0].id,
        },
        data: {
          quantity: {
            decrement: data.items[i].quantity,
          },
        },
      });
    }
    await this.configService.updateInvoiceNumber();
    const user = await this.prisma.user.findUnique({
      where: {
        email: data.user,
      },
    });
    return await this.prisma.transaction.create({
      data: {
        invoiceNumber: data.invoiceNumber,
        invoiceDate: data.invoiceDate,
        customerName: data.customerName,
        patientId: data.patientId,
        totalAmount: data.totalAmount,
        transactionType: data.transactionType,
        paymentMethod: data.paymentMethod,
        userId: user.id,
        items: {
          create: data.items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            amount: item.amount,
            discount: item.discount,
          })),
        },
      },
    });
  }
  async updateTransaction(id: number, data: any) {
    return await this.prisma.transaction.update({
      where: {
        id: id,
      },
      data: data,
    });
  }
  async deleteTransaction(id: number) {
    return await this.prisma.transaction.delete({
      where: {
        id: id,
      },
    });
  }
  async printTransaction(id: number) {
    const invoiceData = await this.prisma.transaction.findUnique({
      where: {
        id: +id,
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        items: {
          select: {
            id: true,
            productId: true,
            quantity: true,
            unitPrice: true,
            amount: true,
            discount: true,
            product: {
              select: {
                name: true,
                description: true,
              },
            },
          },
        },
      },
    });
    const invoiceTemplate = await this.prisma.printTemplate.findMany({
      where: {
        type: 'INVOICE',
        isDefault: true,
        active: true,
      },
      take: 1,
    });
    const templateSplit = invoiceTemplate[0].htmlContent.split('@LOOP');
    let header = templateSplit[0];
    let footer = templateSplit[2];
    const itemTemplate = templateSplit[1];
    header = header
      .replace('@INVOICE_NUMBER', invoiceData.invoiceNumber)
      .replace('@INVOICE_DATE', invoiceData.createdAt.toDateString());
    let itemHtml = '';
    for (let i = 0; i < invoiceData.items.length; i++) {
      itemHtml += itemTemplate
        .replace('@PRODUCT_NAME', invoiceData.items[i].product.name)
        .replace('@QUANTITY', invoiceData.items[i].quantity.toString())
        .replace('@UNIT_PRICE', invoiceData.items[i].unitPrice.toString())
        .replace('@TOTAL_PRICE', invoiceData.items[i].amount.toString())
        .replace('@INDEX', (i + 1).toString());
    }
    footer = footer
      .replace('@TOTAL_AMOUNT', invoiceData.totalAmount.toString())
      .replace('@PAYMENT_METHOD', invoiceData.paymentMethod);

    const htmlContent = header + itemHtml + footer;
    return {
      html: htmlContent,
    };
  }
}
