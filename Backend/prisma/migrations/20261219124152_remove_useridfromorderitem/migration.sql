/*
  Warnings:

  - You are about to drop the column `branchId` on the `OrderItem` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `OrderItem` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_userId_fkey";

-- AlterTable
ALTER TABLE "OrderItem" DROP COLUMN "branchId",
DROP COLUMN "userId";
