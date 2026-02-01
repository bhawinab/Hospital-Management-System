import { Module } from '@nestjs/common';
import { ConfigService } from './config.service';
import { ConfigController } from './config.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [ConfigController],
  providers: [ConfigService],
  imports: [SharedModule],
})
export class ConfigModule {}
