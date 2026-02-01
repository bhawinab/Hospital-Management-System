import { Role } from '@prisma/client';

export class CreateRoleMenuDto {
  role: Role;

  menuId: number;
}
