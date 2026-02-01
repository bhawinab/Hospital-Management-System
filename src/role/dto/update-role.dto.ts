import { Role } from '@prisma/client';

export class UpdateRoleMenuDto {
  role?: Role;

  menuId?: number;
}
