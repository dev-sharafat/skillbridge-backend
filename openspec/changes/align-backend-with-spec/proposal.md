# Proposal

## Why

The backend has drifted from the `prompt.md` product spec: several required endpoints and models are missing, some routes use different paths or privileges than specified, and end-to-end flows (slot booking, Google Meet resolution, confirmation email, admin oversight, reviews) are incomplete. This change closes the documented gap so the API matches the spec and supports the full student, tutor, and admin journeys.

## What Changes

- **Data model alignment (BREAKING migrations)**: add `AvailabilitySlot`, `Review.tutorId`, `Booking.slotId` (unique) / `meetingLink` / `emailSent` / timestamps, `TutorProfile.hourlyRate` / `categoryId` FK / `defaultMeetLink` / `totalReviews`, `Category.slug` / `description`, and `UserStatus.SUSPENDED`. Migrate existing `scheduledDate` and free-text category data.
- **Auth & profiles**: expose `GET /api/auth/me`; add `PUT /api/tutor/profile` (replacing the create/patch-on-id pair) including `defaultMeetLink`; add role-aware guards on profile updates.
- **Discovery (BREAKING paths)**: move public catalog to `GET /api/tutors` and `GET /api/tutors/:id`; make tutor detail public and include active reviews and open slots; add subject/tutor-name/rate/rating search filters; add landing showcase endpoints.
- **Availability**: implement `GET/POST /api/tutor/availability` and `PUT/DELETE /api/tutor/availability/:id` with ownership checks, unbooked-only deletion, and per-slot `customMeetLink`.
- **Bookings**: create bookings from an open slot atomically (unique slot claim, `isBooked` flag, resolved `meetingLink`); add role-filtered `GET /api/bookings`, `GET /api/bookings/:id`, and `PATCH /api/bookings/:id/status`; add a student dashboard summary (counts plus next upcoming session); enqueue/dispatch confirmation email with `emailSent` tracking.
- **Reviews**: add `POST /api/reviews` restricted to the booking's student on a `COMPLETED` booking, and `GET /api/tutors/:id/reviews`; maintain tutor `ratingAverage` / `totalReviews`.
- **Admin**: implement and mount the admin module for `GET/PATCH /api/admin/users`, `GET /api/admin/bookings`, and admin-guarded `POST`/`DELETE /api/admin/categories/:id`.
- **Email**: add a booking lifecycle email service using the existing nodemailer transport, covering confirmation, cancellation, and completion.
- **Seeding**: add a script to seed admin accounts and category data.

## Capabilities

### New Capabilities

- `auth`: registration/login sessions, authenticated-user context (`/api/auth/me`), and role-based access control.
- `tutor-profiles`: tutor profile lifecycle, hourly rate, category assignment, and default Google Meet host link.
- `discovery`: public tutor catalog, tutor detail with reviews/open slots, category listing, and landing showcase data.
- `availability`: tutor-owned availability slot CRUD with slot-level Google Meet links and booking state.
- `bookings`: slot-based booking creation, role-filtered booking views, booking detail, and status lifecycle.
- `reviews`: student review submission for completed sessions, per-tutor review listing, and rating aggregation.
- `admin`: admin-only user directory and status control, platform booking oversight, and category management.
- `email-notifications`: transactional booking lifecycle emails and delivery tracking.

### Modified Capabilities

<!-- No existing specs exist in this project; all capabilities above are new. -->

## Impact

- **Schema/migrations**: `prisma/schema.prisma` and new Prisma migrations (data backfill for existing bookings/categories).
- **API surface**: route path changes for tutor catalog/detail (breaking), new availability/bookings/reviews/admin/me routes, removal/replacement of `POST /api/tutor` and `PATCH /api/tutor/:id`.
- **Code**: `src/modules/{tutor,booking,review,category,admin,student}`, new `src/modules/availability`, `src/modules/landing` (or equivalent), `src/lib/mailer`, `src/route.ts`.
- **Config/env**: SMTP credentials (`USER_NAME`, `USER_PASSWORD`) and app URL used for meeting/email links; Prisma seed script.
- **Dependencies**: existing `nodemailer`, `zod`, `@prisma/client`; no new runtime dependencies expected.
