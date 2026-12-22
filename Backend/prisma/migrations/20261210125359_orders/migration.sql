-- CreateTable
CREATE TABLE "product" (
    "id" TEXT NOT NULL,
    "img" TEXT NOT NULL,
    "imgid" TEXT,
    "name" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "sale" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,

    CONSTRAINT "product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "img" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "sale" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "finalPrice" TEXT NOT NULL,
    "userid" TEXT NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "product" ADD CONSTRAINT "product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categorey"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_userid_fkey" FOREIGN KEY ("userid") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
