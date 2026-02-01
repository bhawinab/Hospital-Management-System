/*
  Warnings:

  - You are about to drop the column `floorName` on the `Floor` table. All the data in the column will be lost.
  - Added the required column `name` to the `Floor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Floor" DROP COLUMN "floorName",
ADD COLUMN     "name" TEXT NOT NULL;
