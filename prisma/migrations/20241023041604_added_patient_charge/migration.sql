-- CreateTable
CREATE TABLE "PatientCharge" (
    "id" SERIAL NOT NULL,
    "patientId" INTEGER,
    "appointmentId" INTEGER,
    "chargeId" INTEGER NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,
    "discount" DECIMAL(65,30) DEFAULT 0,
    "totalAmount" DECIMAL(65,30) NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PatientCharge_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "PatientCharge" ADD CONSTRAINT "PatientCharge_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PatientCharge" ADD CONSTRAINT "PatientCharge_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES "Appointment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PatientCharge" ADD CONSTRAINT "PatientCharge_chargeId_fkey" FOREIGN KEY ("chargeId") REFERENCES "Charge"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
