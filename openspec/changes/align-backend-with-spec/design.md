# Design

## Context

The existing backend is an Express 5 + Prisma 7 (PostgreSQL) service using better-auth sessions and a per-module `route/controller/service/validation` layout. Public and private tutor routes currently share the singular `/api/tutor` prefix, auth is a single-role `auth(role)` middleware, and the admin module is empty/unmounted. `prompt.md` is the contract; see `proposal.md` for motivation and the delta specs for required behavior.

Key constraints from the current code:
- `generated/prisma` is generated from `prisma/schema.prisma` and is excluded from `tsconfig`.
- `src/lib/auth.ts` already creates a nodemailer transport but never sends email.
- `src/middleware/auth.ts` `auth(role)` has a `.length`/`.includes` bug and only supports one role.
- Route mounting order in `src/app.ts` sends all `/api/auth/*` to better-auth before the app router.

## Goals / Non-Goals

**Goals:**
- Make API paths, privileges, models, and lifecycle match `prompt.md`.
- Keep migrations safe for any existing rows (bookings, tutor categories).
- Centralize mail delivery and meeting-link resolution.
- Reuse the existing module layout and error/validation conventions.

**Non-Goals:**
- Building the frontend or page routes.
- Implementing real Google Calendar API dynamic meeting creation; links are stored/configured URLs only.
- Implementing recurring-slot generation rules or cancellation-policy windows beyond basic status rules.
- Changing the better-auth session mechanism to JWT cookies.

## Decisions

### Schema and migration strategy
- **Add models/fields and backfill, then tighten constraints.** Introduce `AvailabilitySlot`, add `Booking.slotId` (nullable → backfill → unique/required), `Booking.meetingLink`, `Booking.emailSent`, `Booking.createdAt/updatedAt`; rename `TutorProfile.pricePerHour` → `hourlyRate`, add `categoryId` FK, `defaultMeetLink`, `ratingAverage`, `totalReviews`; add `Category.slug/description`; add `UserStatus.SUSPENDED`; add `Review.tutorId`.
- **Backfill existing bookings** by creating a booked `AvailabilitySlot` per legacy booking from `scheduledDate` (assume a 60-minute duration), then linking `slotId`. Keep `scheduledDate` as a deprecated column until a follow-up cleanup, so the migration is reversible.
- **Backfill categories** by matching/creating a `Category` per distinct `TutorProfile.category` string, then setting `categoryId`. Keep the legacy `category` string temporarily to avoid destructive loss.
- **Reset/generate Prisma client** after schema edits (`prisma generate`); migrations authored with `prisma migrate dev --name align_backend_with_spec`.
- Rationale: a single destructive migration is unsafe without knowing production data; additive + backfill + constraint-tightening is reversible. Alternative considered: wipe and recreate (rejected: lossy).

### Atomic slot booking
- Perform booking in a `prisma.$transaction`: conditional `updateMany({ where: { id: slotId, isBooked: false }, data: { isBooked: true } })`; if `count === 0`, throw `AppError(..., 409)`. Then create the booking with the unique `slotId`.
- The unique constraint on `Booking.slotId` is the final guard against races; a Prisma unique-constraint error maps to `409`.
- Rationale: avoids double-booking without app-level locks. Alternative considered: serializable isolation (heavier, retry complexity).

### Meeting-link resolution
- Resolve `booking.meetingLink = slot.customMeetLink ?? tutor.defaultMeetLink` at booking time and persist it, so later changes to the tutor default do not alter an existing booking voucher.
- Reject booking when both links are absent (`400`), since the spec requires a final resolved link.

### Route architecture
- Split tutor concerns into two mount points:
  - `src/modules/tutor` → `/api/tutors` for public `GET /` and `GET /:id` (plus `/api/tutors/:id/reviews` delegated to review module or a dedicated sub-route).
  - Tutor-private profile/availability stay under `/api/tutor/profile` and `/api/tutor/availability`.
- Add `src/modules/availability` for slot CRUD and `src/modules/landing` (or a `showcase` router) for `GET /api/showcase/featured-tutors`, `/top-rated-subjects`, `/testimonials`. The exact showcase paths are not in `prompt.md`, so choose `/api/showcase/*` and document it.
- Add `GET /api/auth/me` as an explicit Express route registered **before** `app.all("/api/auth/*splat", toNodeHandler(auth))`.
- Rationale: keeps public and private concerns separate and avoids route shadowing.

### Middleware redesign
- Replace `auth(role: UserRole)` with `auth(...roles: UserRole[])` (or `auth(roles: UserRole[])`) that returns `401` when no session, `403` when the role is not allowed or the user status is not `ACTIVE`, and attaches `req.user`. Keep the existing call sites working via an overload/array normalization.
- Rationale: multiple roles are needed (booking detail: student + tutor + admin; status: student + tutor) and status enforcement must cover `SUSPENDED`/`BANNED`.

### Email delivery
- Extract the nodemailer transport from `src/lib/auth.ts` into `src/lib/mailer.ts` and export `sendBookingConfirmation`, `sendBookingCancellation`, `sendBookingCompletion`.
- Send fire-and-forget after the transaction commits; catch errors, log, and leave `emailSent = false` on failure so the API response is not blocked. On success set `emailSent = true`.
- Rationale: matches the spec's "email failure does not fail booking" behavior. Alternative considered: synchronous send (rejected: latency and failure coupling).

### Reviews and aggregates
- Create review inside a transaction that also recomputes `ratingAverage` (average of ratings) and `totalReviews` for the tutor, so aggregates stay consistent. Enforce `booking.status === COMPLETED`, `booking.studentId === req.user.id`, and uniqueness on `bookingId`.
- Rationale: spec requires maintained aggregates; transactional update avoids drift.

### Admin module
- Implement `admin.service/controller/route` with `auth(UserRole.ADMIN)` and mount at `/api/admin` in `src/route.ts`. Category create/delete move under admin guards; the existing public `GET /api/categories` stays public.
- Deleting a category referenced by a tutor profile returns `409` (use `onDelete: Restrict` or a pre-check).

### Validation
- Extend zod schemas for new payloads (slot create/update, review, status transition, user status, category slug/description). `RequestValidator` validates only `req.body`; validate params in services/controllers and keep business-rule errors as `AppError`.

### Seeding
- Add `prisma/seed.ts` to create an admin account (credentials from env) and seed default categories. Fix `package.json` scripts: `seed` → `prisma db seed`/`tsx prisma/seed.ts`; remove the broken `seed:role` pointer to `src/middleware/auth.ts`.

## Risks / Trade-offs

- **Legacy data with missing category/meeting link** → keep legacy columns, backfill best-effort, and defer non-null constraints where data may be incomplete.
- **Prisma client regeneration required** → document and run `prisma generate` in tasks; stale generated types otherwise break compilation.
- **Route path change for `/api/tutor` → `/api/tutors` is breaking** → update any consumers; optionally keep a temporary alias for `GET /api/tutor` during the transition. The spec treats plural as authoritative.
- **Email deliverability depends on SMTP env** → gate sending on credentials; failures are recorded, not fatal.
- **Landing/showcase and dashboard paths are chosen, not specified** → record the chosen paths in the design and tasks; adjust later if the frontend contract differs.
- **Denormalized rating aggregates can drift** → recompute transactionally and provide a backfill step for existing reviews.
- **Concurrent slot claims** → unique `slotId` + conditional update handles races; map unique violations to `409`.

## Migration Plan

1. Edit `prisma/schema.prisma`, generate migrations (`add_align_backend_with_spec`), run `prisma generate`.
2. Apply additive migration; run backfill migration for slots, categories, and review aggregates.
3. Deploy backend with new routes; keep legacy aliases where cheap.
4. Rollback: revert code and drop new columns/models via a down migration; legacy `scheduledDate`/`category` columns remain until a later cleanup.
5. Seed admin/categories via `prisma/seed.ts`.

## Open Questions

- Exact frontend contract for landing showcase and student dashboard endpoints; current proposal chooses `/api/showcase/*` and a student dashboard route and can be renamed without schema impact.
