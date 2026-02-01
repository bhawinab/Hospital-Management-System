import { Module } from '@nestjs/common';
import { TemplateService } from './template.service';
import { TemplateController } from './template.controller';
import { SharedModule } from '../shared/shared.module';

@Module({
  controllers: [TemplateController],
  providers: [TemplateService],
  imports: [SharedModule],
})
export class TemplateModule {}
