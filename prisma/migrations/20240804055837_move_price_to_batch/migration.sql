/*
  Warnings:

  - You are about to drop the column `mrp` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `purchasePrice` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `Category` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `marginPrice` to the `Batch` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mrp` to the `Batch` table without a default value. This is not possible if the table is not empty.
  - Added the required column `purchasePrice` to the `Batch` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Product" DROP CONSTRAINT "Product_categoryId_fkey";

-- AlterTable
ALTER TABLE "Batch" ADD COLUMN     "marginPrice" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "mrp" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "purchasePrice" DECIMAL(65,30) NOT NULL;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "mrp",
DROP COLUMN "purchasePrice";

-- DropTable
DROP TABLE "Category";
