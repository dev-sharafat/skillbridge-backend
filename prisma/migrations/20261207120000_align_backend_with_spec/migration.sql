-- Align backend with prompt.md spec.
-- This migration is additive and backfills legacy data before tightening constraints.

-- 1. Extend user status enum.
ALTER TYPE "UserStatus" ADD VALUE 'SUSPENDED';

-- 2. Category: add slug/description and backfill slug from name.
ALTER TABLE "category" ADD COLUMN "description" TEXT;
ALTER TABLE "category" ADD COLUMN "slug" TEXT;

UPDATE "category"
SET "slug" = btrim(regexp_replace(lower("name"), '[^a-z0-9]+', '-', 'g'), '-');

-- Create categories for legacy free-text TutorProfile.category values.
INSERT INTO "category" ("id", "name", "slug")
SELECT gen_random_uuid()::text,
       src."category",
       btrim(regexp_replace(lower(src."category"), '[^a-z0-9]+', '-', 'g'), '-')
FROM (
    SELECT DISTINCT "category"
    FROM "TutorProfile"
    WHERE "category" IS NOT NULL AND btrim("category") <> ''
) AS src
WHERE NOT EXISTS (
    SELECT 1 FROM "category" c WHERE c."name" = src."category"
);

UPDATE "category" SET "slug" = 'category' WHERE "slug" IS NULL OR "slug" = '';

-- Deduplicate slugs before adding the unique constraint.
WITH ranked AS (
    SELECT "id", "slug", row_number() OVER (PARTITION BY "slug" ORDER BY "id") AS rn
    FROM "category"
)
UPDATE "category" c
SET "slug" = c."slug" || '-' || substr(c."id", 1, 8)
FROM ranked r
WHERE c."id" = r."id" AND r.rn > 1;

ALTER TABLE "category" ALTER COLUMN "slug" SET NOT NULL;
CREATE UNIQUE INDEX "category_slug_key" ON "category"("slug");

-- 3. TutorProfile: rename legacy columns and add new fields.
ALTER TABLE "TutorProfile" RENAME COLUMN "pricePerHour" TO "hourlyRate";
ALTER TABLE "TutorProfile" RENAME COLUMN "rating" TO "ratingAverage";
ALTER TABLE "TutorProfile" ALTER COLUMN "ratingAverage" SET DEFAULT 0;
ALTER TABLE "TutorProfile" ALTER COLUMN "category" DROP NOT NULL;
ALTER TABLE "TutorProfile"
    ADD COLUMN "categoryId" TEXT,
    ADD COLUMN "defaultMeetLink" TEXT,
    ADD COLUMN "totalReviews" INTEGER NOT NULL DEFAULT 0;

UPDATE "TutorProfile" tp
SET "categoryId" = c."id"
FROM "category" c
WHERE c."name" = tp."category";

CREATE INDEX "TutorProfile_categoryId_idx" ON "TutorProfile"("categoryId");
ALTER TABLE "TutorProfile"
    ADD CONSTRAINT "TutorProfile_categoryId_fkey"
    FOREIGN KEY ("categoryId") REFERENCES "category"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- 4. AvailabilitySlot model.
CREATE TABLE "AvailabilitySlot" (
    "id" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "isBooked" BOOLEAN NOT NULL DEFAULT false,
    "customMeetLink" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tutorId" TEXT NOT NULL,

    CONSTRAINT "AvailabilitySlot_pkey" PRIMARY KEY ("id")
);

-- 5. Booking: add lifecycle/meeting fields and slot link.
ALTER TABLE "Booking"
    ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ADD COLUMN "emailSent" BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN "meetingLink" TEXT,
    ADD COLUMN "slotId" TEXT,
    ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ALTER COLUMN "scheduledDate" DROP NOT NULL;

-- Create one synthetic booked slot per legacy booking.
INSERT INTO "AvailabilitySlot" ("id", "startTime", "endTime", "isBooked", "createdAt", "tutorId")
SELECT 'legacy_slot_' || replace(b."id", '-', ''),
       COALESCE(b."scheduledDate", CURRENT_TIMESTAMP),
       COALESCE(b."scheduledDate", CURRENT_TIMESTAMP) + INTERVAL '1 hour',
       true,
       CURRENT_TIMESTAMP,
       b."tutorId"
FROM "Booking" b
WHERE NOT EXISTS (
    SELECT 1 FROM "AvailabilitySlot" s
    WHERE s."id" = 'legacy_slot_' || replace(b."id", '-', '')
);

UPDATE "Booking" b
SET "slotId" = 'legacy_slot_' || replace(b."id", '-', '')
WHERE b."slotId" IS NULL;

ALTER TABLE "Booking" ALTER COLUMN "slotId" SET NOT NULL;
CREATE UNIQUE INDEX "Booking_slotId_key" ON "Booking"("slotId");
CREATE INDEX "Booking_studentId_idx" ON "Booking"("studentId");
CREATE INDEX "Booking_tutorId_idx" ON "Booking"("tutorId");
CREATE INDEX "AvailabilitySlot_tutorId_idx" ON "AvailabilitySlot"("tutorId");
CREATE INDEX "AvailabilitySlot_isBooked_idx" ON "AvailabilitySlot"("isBooked");

ALTER TABLE "AvailabilitySlot"
    ADD CONSTRAINT "AvailabilitySlot_tutorId_fkey"
    FOREIGN KEY ("tutorId") REFERENCES "TutorProfile"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Booking"
    ADD CONSTRAINT "Booking_slotId_fkey"
    FOREIGN KEY ("slotId") REFERENCES "AvailabilitySlot"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- 6. Review: add tutor relation and backfill from booking.
ALTER TABLE "Review" ADD COLUMN "tutorId" TEXT;

UPDATE "Review" r
SET "tutorId" = b."tutorId"
FROM "Booking" b
WHERE b."id" = r."bookingId";

ALTER TABLE "Review" ALTER COLUMN "tutorId" SET NOT NULL;
CREATE INDEX "Review_tutorId_idx" ON "Review"("tutorId");
ALTER TABLE "Review"
    ADD CONSTRAINT "Review_tutorId_fkey"
    FOREIGN KEY ("tutorId") REFERENCES "TutorProfile"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- 7. Backfill tutor review aggregates.
UPDATE "TutorProfile" tp
SET "totalReviews" = agg.cnt,
    "ratingAverage" = agg.avg_rating
FROM (
    SELECT b."tutorId" AS tutor_id,
           count(*)::int AS cnt,
           avg(r."rating")::double precision AS avg_rating
    FROM "Review" r
    JOIN "Booking" b ON b."id" = r."bookingId"
    GROUP BY b."tutorId"
) AS agg
WHERE tp."id" = agg.tutor_id;
