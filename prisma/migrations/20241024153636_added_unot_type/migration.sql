-- AlterTable
ALTER TABLE "PatientCharge" ADD COLUMN     "unitTypeId" INTEGER;

-- AddForeignKey
ALTER TABLE "PatientCharge" ADD CONSTRAINT "PatientCharge_unitTypeId_fkey" FOREIGN KEY ("unitTypeId") REFERENCES "UnitType"("id") ON DELETE SET NULL ON UPDATE CASCADE;
