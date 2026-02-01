import { Module } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { TransactionController } from './transaction.controller';
import { SharedModule } from '../shared/shared.module';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';

@Module({
  controllers: [TransactionController],
  providers: [TransactionService, ConfigService],
  imports: [SharedModule, ConfigModule],
})
export class TransactionModule {}
