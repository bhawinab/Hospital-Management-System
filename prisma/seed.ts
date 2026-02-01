import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';
// initialize Prisma Client
const prisma = new PrismaClient();

const roundsOfHashing = 9;


async function main() {
    const initUserPassword = await bcrypt.hash('admin123', bcrypt.genSaltSync( roundsOfHashing,"a"));
    const user = await prisma.user.upsert({
        where: { username: 'admin' },
        update: {
            password: await initUserPassword,
            name: 'Admin',
        },
        create: {
            username: 'admin',
            password: initUserPassword,
            email: 'admin@admin.com',
            roles: 'ADMIN',
            name: 'Admin',
        },
      });
    const invoice_config = await prisma.configuration.upsert({
        where: { key: 'invoice_config' },
        update: {
            value: 'auto'
        },
        create: {
            key: 'invoice_config',
            value: 'auto'
        },
      
    });
    const invoice_number = await prisma.configuration.upsert({
        where: { key: 'invoice_number' },
        update: {
            value: '1'
        },
        create: {
            key: 'invoice_number',
            value: '1'
        },
      
    });
    const invoice_prefix = await prisma.configuration.upsert({
        where: { key: 'invoice_prefix' },
        update: {
            value: 'INV'
        },
        create: {
            key: 'invoice_prefix',
            value: 'INV'
        },
      
    });
    const privileges = [
        { id: 1, name: "UI.Menu.Setup" },
        { id: 2, name: "UI.Menu.Patients" },
        { id: 3, name: "UI.Menu.Appointments" },
        { id: 4, name: "UI.Menu.Pharmacy" },
        { id: 5, name: "UI.Menu.Admin" },
    ];

    for (const privilege of privileges) {
        await prisma.privilege.upsert({
            where: { id: privilege.id },
            update: { name: privilege.name },
            create: privilege,
        });
    }
    const rolePrivileges = [
        { id: 1, role: Role.ADMIN, privilegeId: 1 },
        { id: 2, role: Role.ADMIN, privilegeId: 2 },
        { id: 3, role: Role.ADMIN, privilegeId: 3 },
        { id: 4, role: Role.ADMIN, privilegeId: 4 },
        { id: 5, role: Role.ADMIN, privilegeId: 5 },
    ];

    for (const rolePrivilege of rolePrivileges) {
        await prisma.rolePrivilege.upsert({
            where: { id: rolePrivilege.id },
            update: {
                role: rolePrivilege.role,
                privilegeId: rolePrivilege.privilegeId
            },
            create: {
                role: rolePrivilege.role,
                privilegeId: rolePrivilege.privilegeId,
            },
        });
    }
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    // close Prisma Client at the end
    await prisma.$disconnect();
  });