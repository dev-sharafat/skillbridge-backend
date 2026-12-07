# Spec Delta

## Purpose

Defines the slot-based booking lifecycle, including atomic slot reservation, role-filtered booking views, meeting-link resolution, and confirmed/completed/cancelled status transitions.

## ADDED Requirements

### Requirement: Create booking from an open slot
The system SHALL expose `POST /api/bookings` to authenticated students, creating a booking tied to a single open availability slot and resolving the meeting link from the slot's custom link or the tutor's default link.

#### Scenario: Book an open slot
- **WHEN** a student books an existing unbooked slot
- **THEN** the system creates a `CONFIRMED` booking, marks the slot booked, and returns the booking with a non-empty meeting link

#### Scenario: Slot-specific link takes precedence
- **WHEN** the booked slot has a `customMeetLink`
- **THEN** the booking uses that link instead of the tutor's default link

#### Scenario: Fall back to default link
- **WHEN** the booked slot has no custom link and the tutor has a default link
- **THEN** the booking uses the tutor's default link

#### Scenario: Reject already-booked slot
- **WHEN** a student attempts to book a slot that is already booked
- **THEN** the system rejects the request with a conflict error

#### Scenario: Reject missing slot
- **WHEN** a student attempts to book without a valid slot identifier
- **THEN** the system rejects the request with a validation error

#### Scenario: Reserve slot atomically
- **WHEN** two students attempt to book the same slot concurrently
- **THEN** at most one booking succeeds and the other receives a conflict error

### Requirement: Retrieval of bookings by role
The system SHALL expose `GET /api/bookings`, returning bookings filtered to the current user's role: students see their own bookings, tutors see bookings for their profile.

#### Scenario: Student lists own bookings
- **WHEN** a student requests `GET /api/bookings`
- **THEN** the system returns only that student's bookings

#### Scenario: Tutor lists own bookings
- **WHEN** a tutor requests `GET /api/bookings`
- **THEN** the system returns only bookings belonging to that tutor

### Requirement: Booking detail
The system SHALL expose `GET /api/bookings/:id`, returning a booking's details and meeting link to the booking's student, its tutor, or an admin.

#### Scenario: Participant views booking
- **WHEN** the booking's student, tutor, or an admin requests the booking by id
- **THEN** the system returns the booking voucher including status and meeting link

#### Scenario: Unrelated user denied
- **WHEN** an authenticated user who is not a participant or admin requests the booking
- **THEN** the system returns `403 Forbidden`

#### Scenario: Unknown booking
- **WHEN** a participant requests a booking id that does not exist
- **THEN** the system returns `404 Not Found`

### Requirement: Booking status transitions
The system SHALL expose `PATCH /api/bookings/:id/status` enforcing the lifecycle: `CONFIRMED` to `COMPLETED` by the tutor, and `CONFIRMED` to `CANCELLED` by the student or tutor.

#### Scenario: Tutor completes a confirmed booking
- **WHEN** the tutor marks a `CONFIRMED` booking `COMPLETED`
- **THEN** the system updates the status and unlocks review submission

#### Scenario: Participant cancels a confirmed booking
- **WHEN** the booking's student or tutor cancels a `CONFIRMED` booking
- **THEN** the system sets it `CANCELLED` and frees its slot for rebooking

#### Scenario: Reject invalid transition
- **WHEN** a request attempts a transition not allowed from the booking's current status or by the caller's role
- **THEN** the system rejects the request with `403` or `409`

### Requirement: Student dashboard summary
The system SHALL expose an authenticated student dashboard endpoint returning upcoming and completed booking counts plus the next upcoming session with its meeting link.

#### Scenario: Student dashboard summary
- **WHEN** an authenticated student requests their dashboard summary
- **THEN** the system returns booking counts and the next upcoming `CONFIRMED` session, or a null next session when none exists

#### Scenario: Non-student denied
- **WHEN** a tutor or unauthenticated user requests the student dashboard summary
- **THEN** the system returns `403` or `401` respectively

### Requirement: Booking timestamps
The system SHALL record `createdAt` and `updatedAt` for every booking and expose them in booking responses.

#### Scenario: Timestamps present
- **WHEN** a booking is created and later updated
- **THEN** its creation and last-update timestamps are returned
