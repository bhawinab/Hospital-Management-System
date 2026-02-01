import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { SharedModule } from 'src/shared/shared.module';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService],
  imports: [SharedModule],
})
export class ProfileModule {}
