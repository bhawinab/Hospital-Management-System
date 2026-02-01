/*
  Warnings:

  - Made the column `patientId` on table `PatientCharge` required. This step will fail if there are existing NULL values in that column.
  - Made the column `appointmentId` on table `PatientCharge` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "PatientCharge" DROP CONSTRAINT "PatientCharge_appointmentId_fkey";

-- DropForeignKey
ALTER TABLE "PatientCharge" DROP CONSTRAINT "PatientCharge_patientId_fkey";

-- AlterTable
ALTER TABLE "PatientCharge" ALTER COLUMN "patientId" SET NOT NULL,
ALTER COLUMN "appointmentId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "PatientCharge" ADD CONSTRAINT "PatientCharge_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PatientCharge" ADD CONSTRAINT "PatientCharge_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES "Appointment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
