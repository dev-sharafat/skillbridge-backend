# Tasks

## 1. Schema, migrations, and generated client

- [x] 1.1 Add `SUSPENDED` to `UserStatus` and verify `npx prisma validate` succeeds
- [x] 1.2 Add `AvailabilitySlot` model and `Booking.slotId` (unique) / `meetingLink` / `emailSent` / `createdAt` / `updatedAt`; verify `npx prisma validate`
- [x] 1.3 Update `TutorProfile` (`hourlyRate`, `categoryId` FK, `defaultMeetLink`, `ratingAverage`, `totalReviews`) and `Category` (`slug`, `description`) in `prisma/schema.prisma`; verify `npx prisma validate`
- [x] 1.4 Add `Review.tutorId` relation and category delete-restrict behavior; verify `npx prisma validate`
- [x] 1.5 Author additive migration and backfill (synthetic slots for legacy `scheduledDate`, categories from legacy `category`, aggregate recompute) and verify `npx prisma migrate dev --name align_backend_with_spec` applies cleanly
- [x] 1.6 Run `npx prisma generate` and verify `npx tsc --noEmit` no longer reports stale generate types

## 2. Auth middleware and current-user context

- [x] 2.1 Redesign `src/middleware/auth.ts` to accept multiple roles and reject non-`ACTIVE` users; verify a student on a tutor route gets `403` and a suspended user gets `403`
- [x] 2.2 Add `GET /api/auth/me` route registered before the better-auth catch-all in `src/app.ts`; verify `curl` returns the session user and `401` without a session
- [x] 2.3 Add `auth` guards to existing tutor/booking/review/student routes and verify unauthenticated calls return `401`

## 3. Tutor profiles

- [x] 3.1 Replace `POST /api/tutor` + `PATCH /api/tutor/:id` with `PUT /api/tutor/profile` in `src/modules/tutor`; verify create-then-update via `curl`
- [x] 3.2 Support `hourlyRate`, `categoryId`, `defaultMeetLink`, `bio`, `skills` with validation and category existence checks; verify unknown `categoryId` returns `400`
- [x] 3.3 Verify a tutor cannot update another tutor's profile (`403`) and duplicate profile creation is rejected

## 4. Discovery and landing showcase

- [x] 4.1 Move public catalog to `GET /api/tutors` and `GET /api/tutors/:id`; verify unauthenticated requests succeed and exclude non-active tutors
- [x] 4.2 Implement search by tutor name/subject plus category, max-rate, and min-rating filters; verify each filter with seeded data
- [x] 4.3 Include active reviews and unbooked future slots in tutor detail; verify a booked slot is absent
- [x] 4.4 Add public `GET /api/categories` returning `name`, `slug`, `description`; verify response shape
- [x] 4.5 Add showcase endpoints (`GET /api/showcase/featured-tutors`, `/top-rated-subjects`, `/testimonials`) and verify each returns data without auth

## 5. Availability management

- [x] 5.1 Create `src/modules/availability` with `GET/POST /api/tutor/availability`; verify a tutor can list and create slots and another tutor cannot see them
- [x] 5.2 Add `PUT/DELETE /api/tutor/availability/:id` with ownership and unbooked-only checks; verify editing/deleting a booked slot is rejected
- [x] 5.3 Validate `startTime < endTime` and store optional `customMeetLink`; verify invalid ranges return `400`

## 6. Bookings lifecycle and dashboard

- [x] 6.1 Rewrite booking creation to require `slotId`, claim the slot atomically, set `isBooked`, and persist the resolved `meetingLink`; verify double-booking returns `409`
- [x] 6.2 Verify custom slot link wins over tutor default and missing links are rejected with `400`
- [x] 6.3 Replace `GET /api/booking/:tutorId` with role-filtered `GET /api/bookings`; verify students see only their bookings and tutors see only theirs
- [x] 6.4 Add `GET /api/bookings/:id` returning status, time, and meeting link to participants/admin; verify unrelated users get `403`
- [x] 6.5 Add `PATCH /api/bookings/:id/status` enforcing tutor→`COMPLETED` and student/tutor→`CANCELLED`, freeing the slot on cancel; verify invalid transitions are rejected
- [x] 6.6 Add the student dashboard summary endpoint (counts + next upcoming session); verify it returns `null` next session when none exists and rejects non-students

## 7. Reviews

- [x] 7.1 Add `POST /api/reviews` restricted to the booking's student with a `COMPLETED` booking and rating 1–5; verify non-owner, incomplete, duplicate, and out-of-range cases are rejected
- [x] 7.2 Add public `GET /api/tutors/:id/reviews`; verify it returns that tutor's reviews newest first and an empty list when none exist
- [x] 7.3 Update `ratingAverage`/`totalReviews` transactionally on review creation and backfill existing reviews; verify aggregates match a manual count

## 8. Admin module and categories

- [x] 8.1 Implement and mount `src/modules/admin` at `/api/admin` with admin-only guards; verify non-admin requests get `403`
- [x] 8.2 Add `GET /api/admin/users` and `PATCH /api/admin/users/:id` (`ACTIVE`/`SUSPENDED`/`BANNED`); verify status changes and invalid status rejection
- [x] 8.3 Add `GET /api/admin/bookings` including meeting links; verify full booking list for admins
- [x] 8.4 Move category create/delete to admin-guarded `POST /api/admin/categories` and `DELETE /api/admin/categories/:id`; verify non-admin create is `403` and in-use delete is `409`
- [x] 8.5 Add `slug`/`description` validation and unique slug generation; verify duplicate slug is rejected

## 9. Email notifications

- [x] 9.1 Extract the nodemailer transport into `src/lib/mailer.ts` and verify `src/lib/auth.ts` still imports/uses auth-only concerns
- [x] 9.2 Send booking confirmation with session time and meet link after commit, setting `emailSent` true/false; verify a stubbed failure still returns the booking with `emailSent: false`
- [x] 9.3 Send cancellation and completion emails with session details; verify the send paths are invoked on the corresponding status transitions

## 10. Seeding and configuration

- [x] 10.1 Add `prisma/seed.ts` to create an admin account and default categories; verify `npx prisma db seed` (or the configured script) runs idempotently
- [x] 10.2 Fix `package.json` scripts (`seed`, remove broken `seed:role`) and document required SMTP env vars; verify the scripts run as written

## 11. Integration verification

- [x] 11.1 Run `npx tsc --noEmit` and `npx prisma validate` and verify both pass
- [x] 11.2 Run an end-to-end smoke flow with seeded data: register tutor → set profile/availability → register student → browse → book → confirm email flag → complete → review → admin oversight; verify each step returns the expected status
- [x] 11.3 Confirm `src/route.ts` mounts all new routers and no legacy conflicting routes remain; verify route list against `prompt.md`

## Workflow follow-up

- Archive the change after review and verification are complete.
- Sync delta specs into main specs on archive.
