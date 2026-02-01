import { Controller, NotFoundException } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { Get, Patch, Param, Body } from '@nestjs/common';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService: ProfileService) {}

    @Get(':id')
    async getProfile(@Param('id') userId: number) {
      const profile = await this.profileService.getProfile(+userId);
      if (!profile) {
        throw new NotFoundException('Profile not found');
      }
      return profile;
    }
  
    @Patch(':id')
    async updateProfile(@Param('id') id: number, @Body() updateProfileDto: any) {
      return this.profileService.updateProfile(+id, updateProfileDto);
    }
}
