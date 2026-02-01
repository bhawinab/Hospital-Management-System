/*
  Warnings:

  - You are about to drop the column `deletedAt` on the `Patient` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "deletedAt";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "department" TEXT,
ADD COLUMN     "experience" TEXT,
ADD COLUMN     "profileImage" BYTEA,
ADD COLUMN     "qualification" TEXT,
ADD COLUMN     "specialization" TEXT;
