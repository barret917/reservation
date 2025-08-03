/*
  Warnings:

  - You are about to drop the column `number` on the `ZoneItem` table. All the data in the column will be lost.
  - You are about to drop the column `posX` on the `ZoneItem` table. All the data in the column will be lost.
  - You are about to drop the column `posY` on the `ZoneItem` table. All the data in the column will be lost.
  - You are about to alter the column `width` on the `ZoneItem` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(5,4)`.
  - You are about to alter the column `height` on the `ZoneItem` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(5,4)`.
  - Added the required column `x` to the `ZoneItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `y` to the `ZoneItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ZoneItem" DROP COLUMN "number",
DROP COLUMN "posX",
DROP COLUMN "posY",
ADD COLUMN     "x" DECIMAL(5,4) NOT NULL,
ADD COLUMN     "y" DECIMAL(5,4) NOT NULL,
ALTER COLUMN "width" SET DATA TYPE DECIMAL(5,4),
ALTER COLUMN "height" SET DATA TYPE DECIMAL(5,4);
