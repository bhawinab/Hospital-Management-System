import { Injectable, NotFoundException } from '@nestjs/common';
import { SharedService } from 'src/shared/shared.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
    constructor(private prisma: SharedService) {}

    async getProfile(userId: number) {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          roles: true,
          department: true,
          specialization: true,
          experience: true,
          address: true,
          licenseNumber: true,
          qualification: true,
          theme: true,
          bio: true,

        },
      });
  
      if (!user) {
        throw new NotFoundException('User not found');
      }
  
      return user;
    }
  
    async updateProfile(userId: number, updateProfileDto: UpdateProfileDto) {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
      });
  
      if (!user) {
        throw new NotFoundException('User not found');
      }
  
      return this.prisma.user.update({
        where: { id: userId },
        data: updateProfileDto,
      });
    }
}
