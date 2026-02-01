import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { SharedService } from '../shared/shared.service';
import * as bcrypt from 'bcrypt';
import { Prisma, Role } from '@prisma/client';

@Injectable()
export class UsersService {
  private roundsOfHashing = 9;
  constructor(private prisma: SharedService) {}

  async create(createUserDto: Prisma.UserCreateInput) {
    const hashedPassword = await this.hashPassword(createUserDto.password);

    return this.prisma.user.create({
      data: {
        ...createUserDto, // Spread other user data
        password: hashedPassword, // Store the hashed password
      },
    });
  }
  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.roundsOfHashing);
    return await bcrypt.hash(password, salt);
  }

  async findAll(role: Role) {
    let users = [];

    if (role) {
      users = await this.prisma.user.findMany({
        where: { roles: role }, // Filter by role
      });
    } else {
      users = await this.prisma.user.findMany(); // Get all users
    }
    return users;
  }
  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }
  findUserByEmail(email: string) {
    return this.prisma.user.findUnique(
      { 
        where: 
        { email } 
      }
    );
  }

  findUserByEmailWithOutPassword(email: string) {
    return this.prisma.user.findUnique(
      { 
        where: 
        { email },
        select: {
          id: true,
          email: true,
          username: true,
          name: true,
          roles: true,
          createdAt: true,
          updatedAt: true,
          isActive: true,
        }
      }
    );
  }

  findUserByUsername(username: string) {
    return this.prisma.user.findUnique({ where: { username } });
  }

  async update(id: number, updateUserDto: Prisma.UserUpdateInput) {
    const existingUser = await this.prisma.user.findUnique({ where: { id } });

    if (!existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Hash password if it's provided in the update DTO
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async remove(id: number) {
    const deletedUser = await this.prisma.user.delete({ where: { id } });

    if (!deletedUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return; // Return nothing for a successful delete with 204 status
  }
  async updateProfileImage(userId: number, fileBuffer: Buffer) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { profileImage: fileBuffer },
    });
  }

  async getProfileImage(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { profileImage: true },
    });
    return user?.profileImage;
  }
  async getUserPrivileges(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { roles: true }, // Get the user's role
    });

    if (!user) throw new NotFoundException('User not found');

    return this.prisma.rolePrivilege.findMany({
      where: { role: user.roles },
      include: { privilege: true },
    });
  }
}
