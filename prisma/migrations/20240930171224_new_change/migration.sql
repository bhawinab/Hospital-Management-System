/*
  Warnings:

  - You are about to drop the column `durationMinutes` on the `Appointment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "durationMinutes";

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "dosage" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "bio" TEXT;
