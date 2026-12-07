# SkillBridge Backend — Incomplete Works

Gap analysis: `prompt.md` spec vs. current codebase (`src/`, `prisma/schema.prisma`).

## Missing API Endpoints

### Auth & Profiles
- [ ] `PUT /api/tutor/profile` — spec route; actual has `POST /api/tutor` + `PATCH /api/tutor/:id` instead
- [ ] `GET /api/auth/me` — better-auth exposes `/api/auth/get-session`, not the spec's `/me` route

### Discovery
- [ ] `GET /api/tutors` — implemented as `GET /api/tutor` (path mismatch); search filters only `category`, not subject/tutor name
- [ ] `GET /api/tutors/:id` — implemented as `GET /api/tutor/:id` but auth-gated to TUTOR (spec: public); does not include active reviews or open slots

### Schedule & Availability (entirely missing)
- [ ] `GET /api/tutor/availability`
- [ ] `POST /api/tutor/availability`
- [ ] `PUT /api/tutor/availability/:id`
- [ ] `DELETE /api/tutor/availability/:id`
- [ ] No `AvailabilitySlots` model in Prisma schema (only `TutorProfile.availability Json?`)

### Bookings
- [ ] `GET /api/bookings/:id` — not implemented (existing `GET /api/booking/:tutorId` fetches by tutor, not booking id)
- [ ] `PATCH /api/bookings/:id/status` — no status-transition endpoint (Tutor → COMPLETED, Student/Tutor → CANCELLED)
- [ ] `GET /api/bookings` — student-only; spec requires role-filtered results (tutor should list own bookings too)
- [ ] Booking create ignores slots: no `slot_id`, no `is_booked` flagging, no unique-slot constraint

### Reviews
- [ ] `POST /api/reviews` — student review submission for COMPLETED bookings not implemented
- [ ] `GET /api/tutors/:id/reviews` — per-tutor reviews not implemented (only `GET /api/review` listing all)

### Admin (module is empty: controller/service/route are blank and not mounted in `src/route.ts`)
- [ ] `GET /api/admin/users`
- [ ] `PATCH /api/admin/users/:id` (ACTIVE / SUSPENDED / BANNED)
- [ ] `GET /api/admin/bookings` (commented out in `booking.route.ts`)
- [ ] `POST /api/admin/categories` — create exists at `POST /api/category` but has no admin auth guard
- [ ] `DELETE /api/admin/categories/:id` — not implemented

## Missing Features

- [ ] Google Meet integration — no `default_meet_link`, no per-slot `custom_meet_link`, no meeting-link resolution on booking
- [ ] Confirmation email dispatch — nodemailer transporter exists in `src/lib/auth.ts` but is never used to send booking emails; no `email_sent` tracking
- [ ] Booking lifecycle email + calendar details per flow diagram in `prompt.md`
- [ ] Student dashboard metrics / next-upcoming-session summary endpoint
- [ ] Landing showcase endpoints (featured tutors, top-rated subjects, testimonials)
- [ ] Category management: no slug, no description (schema has only `name`)

## Schema Mismatches (`prisma/schema.prisma` vs `prompt.md`)

- [ ] `User.status` — missing `SUSPENDED` (enum only has `ACTIVE`, `BANNED`)
- [ ] `TutorProfiles` — missing `hourly_rate` (has `pricePerHour`), `category_id` FK (has free-text `category`), `default_meet_link`, `total_reviews`
- [ ] `AvailabilitySlots` model — missing entirely (`tutor_id`, `start_time`, `end_time`, `is_booked`, `custom_meet_link`)
- [ ] `Bookings` — missing `slot_id` (unique), `meeting_link`, `email_sent`, `created_at`, `updated_at` (has `scheduledDate` instead)
- [ ] `Categories` — missing `slug`, `description`
- [ ] `Reviews` — missing `tutor_id` (derivable via booking, but spec lists it)

## Notes

- Admin accounts must be seeded directly into the database (no seed script exists; `npm run seed:role` points at `src/middleware/auth.ts` which is not a seeder).
- Auth uses better-auth sessions instead of spec's JWT HTTP-only cookies — functional equivalent, route paths differ.
