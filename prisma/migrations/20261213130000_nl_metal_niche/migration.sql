-- AlterEnum
ALTER TYPE "Industry" ADD VALUE 'METAL';

-- AlterTable
ALTER TABLE "Job" ALTER COLUMN "currency" SET DEFAULT 'EUR';
