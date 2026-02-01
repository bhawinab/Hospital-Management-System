import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [RoleController],
  providers: [RoleService],
  imports: [SharedModule],
})
export class RoleModule {}
