# Spec Delta

## Purpose

Defines how tutors create and maintain their public professional profile, including biography, hourly rate, subject category, and their default Google Meet host link.

## ADDED Requirements

### Requirement: Tutor profile creation and update
The system SHALL allow an authenticated tutor to create or update their own profile via `PUT /api/tutor/profile`, including bio, hourly rate, category, skills, and default meet link.

#### Scenario: Create a first-time tutor profile
- **WHEN** an authenticated tutor without a profile submits valid profile data
- **THEN** the system creates the profile associated with that tutor's user and returns it

#### Scenario: Update an existing tutor profile
- **WHEN** an authenticated tutor submits changed profile fields
- **THEN** the system updates only the supplied fields and returns the updated profile

#### Scenario: Prevent editing another tutor's profile
- **WHEN** a tutor attempts to update a profile not owned by their account
- **THEN** the system returns `403 Forbidden`

#### Scenario: Reject missing authentication
- **WHEN** an unauthenticated request calls `PUT /api/tutor/profile`
- **THEN** the system returns `401 Unauthorized`

### Requirement: Tutor profile fields
The system SHALL persist each tutor profile with `hourlyRate`, a required `categoryId` referencing an existing category, a unique `userId`, and an optional `defaultMeetLink`.

#### Scenario: Reject unknown category
- **WHEN** a tutor submits a `categoryId` that does not exist
- **THEN** the system rejects the request with a validation error

#### Scenario: Reject duplicate profile per user
- **WHEN** a tutor who already has a profile attempts to create a second profile
- **THEN** the system rejects the duplicate creation
