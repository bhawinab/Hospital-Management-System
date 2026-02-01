import { Injectable } from '@nestjs/common';
import { SharedService } from '../shared/shared.service';
import { CreateRoleMenuDto } from './dto/create-role.dto';
import { Prisma, Role } from '@prisma/client';
import { UpdateRoleMenuDto } from './dto/update-role.dto';
import { AssignPrivilegeDto, RemovePrivilegeDto } from './dto/role-privilege.dto';

@Injectable()
export class RoleService {
    constructor(private prisma:SharedService) {}

    async findAll() {
        // Get all roles from the Role enum
        const roles = Object.values(Role);
    
        // Fetch privilege counts for each role
        const rolesWithPrivilegeCounts = await Promise.all(
          roles.map(async (role) => {
            const privilegeCount = await this.prisma.rolePrivilege.count({
              where: { role },
            });
            return {
              id: role, // Use the role value as the ID
              name: role, // Use the role value as the name
              privilegeCount,
            };
          })
        );
    
        return rolesWithPrivilegeCounts;
      }
    getRolePrivileges(role: string) {
        return this.prisma.rolePrivilege.findMany({
            where: {
                role: role as any, // Cast to the appropriate enum type if needed
            },
            include: { privilege: true }
        })
    }
    getAllPrivileges() {
        return this.prisma.privilege.findMany();
    }

    async assignPrivilege(assignPrivilegeDto: AssignPrivilegeDto) {
        const { role, privilegeId } = assignPrivilegeDto;
    
        // Check if the role-privilege assignment already exists
        const existingAssignment = await this.prisma.rolePrivilege.findFirst({
          where: {
            role: role as any, // Cast to the appropriate enum type if needed
            privilegeId,
          },
        });
    
        if (existingAssignment) {
          throw new Error('Privilege is already assigned to this role.');
        }
    
        // Create a new role-privilege assignment
        return this.prisma.rolePrivilege.create({
          data: {
            role: role as any, // Cast to the appropriate enum type if needed
            privilegeId,
          },
        });
      }
    
      async removePrivilege(removePrivilegeDto: RemovePrivilegeDto) {
        const { role, privilegeId } = removePrivilegeDto;
    
        // Delete the role-privilege assignment
        return this.prisma.rolePrivilege.deleteMany({
          where: {
            role: role as any, // Cast to the appropriate enum type if needed
            privilegeId,
          },
        });
      }

   
}
