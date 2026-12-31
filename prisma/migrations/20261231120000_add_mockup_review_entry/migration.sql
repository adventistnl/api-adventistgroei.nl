-- CreateTable
CREATE TABLE "MockupReviewEntry" (
    "id" BIGSERIAL NOT NULL,
    "kind" TEXT NOT NULL,
    "line" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MockupReviewEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MockupReviewEntry_kind_created_at_idx" ON "MockupReviewEntry"("kind", "created_at");
