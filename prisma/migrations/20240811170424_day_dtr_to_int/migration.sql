/*
  Warnings:

  - Changed the type of `days` on the `Medication` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Medication" DROP COLUMN "days",
ADD COLUMN     "days" INTEGER NOT NULL;
