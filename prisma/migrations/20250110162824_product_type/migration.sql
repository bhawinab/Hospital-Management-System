-- AlterTable
ALTER TABLE "Prescription" ADD COLUMN     "diagnosis" TEXT,
ADD COLUMN     "presentMedicalHistory" TEXT;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "productType" TEXT DEFAULT 'tablet';

-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "pastMedicalHistory" TEXT;
