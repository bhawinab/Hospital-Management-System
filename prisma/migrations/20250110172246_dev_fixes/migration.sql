/*
  Warnings:

  - The `age` column on the `Patient` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `pastMedicalHistory` on the `Transaction` table. All the data in the column will be lost.
  - Made the column `productType` on table `Product` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "pastMedicalHistory" TEXT,
DROP COLUMN "age",
ADD COLUMN     "age" INTEGER;

-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "productType" SET NOT NULL,
ALTER COLUMN "productType" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Transaction" DROP COLUMN "pastMedicalHistory";
