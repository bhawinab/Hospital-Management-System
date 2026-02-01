/*
  Warnings:

  - You are about to drop the `Menu` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `RoleMenuMapping` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "RoleMenuMapping" DROP CONSTRAINT "RoleMenuMapping_menuId_fkey";

-- DropTable
DROP TABLE "Menu";

-- DropTable
DROP TABLE "RoleMenuMapping";
