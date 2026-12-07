# Spec Delta

## Purpose

Defines how tutors manage bookable availability slots, including optional slot-specific Google Meet links, and how slot booking state is represented.

## ADDED Requirements

### Requirement: List own availability slots
The system SHALL expose `GET /api/tutor/availability` to an authenticated tutor, returning all slots owned by that tutor.

#### Scenario: Tutor lists slots
- **WHEN** an authenticated tutor requests their availability
- **THEN** the system returns that tutor's slots only

#### Scenario: Unauthenticated access
- **WHEN** an unauthenticated client requests `GET /api/tutor/availability`
- **THEN** the system returns `401 Unauthorized`

### Requirement: Create availability slots
The system SHALL expose `POST /api/tutor/availability` allowing a tutor to create one or more slots with `startTime`, `endTime`, and an optional `customMeetLink`.

#### Scenario: Create a slot with custom meet link
- **WHEN** a tutor submits a valid time range and custom meet link
- **THEN** the system creates an unbooked slot owned by that tutor with the custom link stored

#### Scenario: Create a slot without custom link
- **WHEN** a tutor submits a valid time range without a custom meet link
- **THEN** the system creates the slot and later resolves the tutor's default meet link at booking time

#### Scenario: Reject invalid time range
- **WHEN** a tutor submits an end time that is not after the start time
- **THEN** the system rejects the request with a validation error

### Requirement: Update availability slots
The system SHALL expose `PUT /api/tutor/availability/:id` allowing the owning tutor to update the slot time range or custom meet link.

#### Scenario: Update own unbooked slot
- **WHEN** the owning tutor updates an unbooked slot's time or custom link
- **THEN** the system persists the changes and returns the updated slot

#### Scenario: Deny editing another tutor's slot
- **WHEN** a tutor attempts to update a slot they do not own
- **THEN** the system returns `403 Forbidden`

#### Scenario: Deny editing a booked slot
- **WHEN** a tutor attempts to change the time of a slot that is already booked
- **THEN** the system rejects the change

### Requirement: Delete availability slots
The system SHALL expose `DELETE /api/tutor/availability/:id` allowing the owning tutor to delete an unbooked slot.

#### Scenario: Delete own unbooked slot
- **WHEN** the owning tutor deletes an unbooked slot
- **THEN** the system removes the slot

#### Scenario: Deny deleting a booked slot
- **WHEN** a tutor attempts to delete a slot that is already booked
- **THEN** the system rejects the deletion

### Requirement: Slot booking state
The system SHALL persist each slot with `isBooked` defaulting to false and SHALL only expose unbooked slots for public booking.

#### Scenario: New slot is unbooked
- **WHEN** a slot is created
- **THEN** its `isBooked` value is `false`

#### Scenario: Booked slot hidden from public availability
- **WHEN** a slot has been booked
- **THEN** it is not offered to other learners as an open slot
