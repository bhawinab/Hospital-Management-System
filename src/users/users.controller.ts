import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  UseInterceptors,
  UploadedFile,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { Prisma, Role } from '@prisma/client';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from 'src/auth/auth.guard';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard)
  @Get(':id/privileges')
  async getUserPrivileges(@Param('id') id: string) {
    const privileges = await this.usersService.getUserPrivileges(Number(id));
    return privileges.map((rp) => rp.privilege.name);
  }

  
  @Post('upload/:id')
  @UseInterceptors(FileInterceptor('file'))
  async uploadProfile(
    @Param('id') userId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const fileBuffer = file.buffer; // Get file buffer
    return this.usersService.updateProfileImage(+userId, fileBuffer);
  }

  // Get Profile Image
  @Get('profile-image/:id')
  async getProfileImage(@Param('id') userId: number, @Res() res: Response) {
    const imageBuffer = await this.usersService.getProfileImage(+userId);
    if (!imageBuffer) return res.status(404).send('Image not found');
    res.setHeader('Content-Type', 'image/jpeg'); 
    res.send(imageBuffer);
  }

  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully.' })
  @Post()
  create(@Body() createUserDto: Prisma.UserCreateInput) {
    return this.usersService.create(createUserDto);
  }

  @ApiOperation({ summary: 'Get all users (optional filtering by role)' })
  @ApiResponse({ status: 200, description: 'List of users' })
  @ApiQuery({
    name: 'role',
    required: false,
    description: 'Filter users by role (ADMIN, PHYSICIAN, STAFF)',
    enum: Role,
  })
  @Get()
  async findAll(@Query('role') role: Role) {
    return this.usersService.findAll(role);
  }

  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiResponse({ status: 200, description: 'User details.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @ApiOperation({ summary: 'Update a user by ID' })
  @ApiResponse({ status: 200, description: 'User updated successfully.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: Prisma.UserUpdateInput,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  @ApiOperation({ summary: 'Delete a user by ID' })
  @ApiResponse({ status: 204, description: 'User deleted successfully.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}
