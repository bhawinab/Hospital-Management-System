import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { ProductsModule } from './products/products.module';
import { PatientsModule } from './patients/patients.module';
import { PrescriptionsModule } from './prescriptions/prescriptions.module';
import { SharedModule } from './shared/shared.module';
import { ConfigModule } from './config/config.module';
import { TransactionModule } from './transaction/transaction.module';
import { AuthModule } from './auth/auth.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { RoleModule } from './role/role.module';
import { TemplateModule } from './template/template.module';
import { ChargeModule } from './charge/charge.module';
import { BedModule } from './bed/bed.module';
import { ProfileModule } from './profile/profile.module';

@Module({
  imports: [UsersModule, AppointmentsModule, ProductsModule, PatientsModule, PrescriptionsModule, SharedModule, ConfigModule, TransactionModule,AuthModule, DashboardModule, RoleModule, TemplateModule, ChargeModule, BedModule, ProfileModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
