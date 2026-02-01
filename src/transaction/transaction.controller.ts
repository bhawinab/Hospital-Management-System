import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '../auth/auth.guard';

@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Get()
  getTransaction() {
    return this.transactionService.getTransaction();
  }
  @Get(':id')
  getTransactionById(@Param('id') id: number) {
    return this.transactionService.getTransactionById(id);
  }
  @UseGuards(AuthGuard)
  @Post()
  createTransaction(
    @Body() data: Prisma.TransactionCreateInput,
    @Request() req,
  ) {
    data.user = req.user.email;
    return this.transactionService.createTransaction(data);
  }
  @Put()
  updateTransaction(id: number, data: any) {
    return this.transactionService.updateTransaction(id, data);
  }
  @Delete()
  deleteTransaction(id: number) {
    return this.transactionService.deleteTransaction(id);
  }

  @Get(':id/print')
  printTransaction(@Param('id') id: number) {
    return this.transactionService.printTransaction(id);
  }
}
