import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { RoleService } from './role.service';
import { AssignPrivilegeDto, RemovePrivilegeDto } from './dto/role-privilege.dto';

@Controller('role')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Get('privileges')
  async getAllPrivileges() {
    return this.roleService.getAllPrivileges();
  }

  @Get('role-privileges/:role')
  async getRolePrivileges(@Param('role') role: string) {
    return this.roleService.getRolePrivileges(role);
  }

  @Get()
  async findAll() {
    return this.roleService.findAll();
  }
  @Post('assign-privilege')
  async assignPrivilege(@Body() assignPrivilegeDto: AssignPrivilegeDto) {
    return this.roleService.assignPrivilege(assignPrivilegeDto);
  }

  @Delete('remove-privilege')
  async removePrivilege(@Body() removePrivilegeDto: RemovePrivilegeDto) {
    return this.roleService.removePrivilege(removePrivilegeDto);
  }
 
}
