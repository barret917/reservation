/*
  Warnings:

  - You are about to drop the column `tableId` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the `Table` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `zoneItemId` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imageUrl` to the `Zone` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Reservation" DROP CONSTRAINT "Reservation_tableId_fkey";

-- DropForeignKey
ALTER TABLE "Table" DROP CONSTRAINT "Table_zoneId_fkey";

-- AlterTable
ALTER TABLE "Reservation" DROP COLUMN "tableId",
ADD COLUMN     "zoneItemId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Zone" ADD COLUMN     "imageUrl" TEXT NOT NULL;

-- DropTable
DROP TABLE "Table";

-- CreateTable
CREATE TABLE "ZoneItem" (
    "id" SERIAL NOT NULL,
    "zoneId" INTEGER NOT NULL,
    "floor" INTEGER NOT NULL DEFAULT 1,
    "label" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "isBooking" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "posX" DOUBLE PRECISION NOT NULL,
    "posY" DOUBLE PRECISION NOT NULL,
    "width" DOUBLE PRECISION NOT NULL,
    "height" DOUBLE PRECISION NOT NULL,
    "seats" INTEGER,

    CONSTRAINT "ZoneItem_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ZoneItem" ADD CONSTRAINT "ZoneItem_zoneId_fkey" FOREIGN KEY ("zoneId") REFERENCES "Zone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reservation" ADD CONSTRAINT "Reservation_zoneItemId_fkey" FOREIGN KEY ("zoneItemId") REFERENCES "ZoneItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
