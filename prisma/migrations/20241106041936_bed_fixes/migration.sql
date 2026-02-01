/*
  Warnings:

  - You are about to drop the column `floorId` on the `Bed` table. All the data in the column will be lost.
  - You are about to drop the column `floorNumber` on the `Floor` table. All the data in the column will be lost.
  - Added the required column `floorName` to the `Floor` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Bed" DROP CONSTRAINT "Bed_floorId_fkey";

-- AlterTable
ALTER TABLE "Bed" DROP COLUMN "floorId";

-- AlterTable
ALTER TABLE "Floor" DROP COLUMN "floorNumber",
ADD COLUMN     "floorName" TEXT NOT NULL;
