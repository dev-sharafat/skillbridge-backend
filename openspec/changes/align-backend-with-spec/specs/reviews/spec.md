# Spec Delta

## Purpose

Defines how students submit reviews for completed sessions, how per-tutor reviews are retrieved publicly, and how tutor rating aggregates are maintained.

## ADDED Requirements

### Requirement: Submit review for completed booking
The system SHALL expose `POST /api/reviews` to the student who owns a `COMPLETED` booking, accepting a rating from 1 to 5 and an optional comment, with at most one review per booking.

#### Scenario: Submit valid review
- **WHEN** the booking's student submits a rating and comment for a `COMPLETED` booking
- **THEN** the system creates the review associated with the booking, student, and tutor

#### Scenario: Reject review for incomplete booking
- **WHEN** a student submits a review for a booking that is not `COMPLETED`
- **THEN** the system rejects the request

#### Scenario: Reject review by non-owner
- **WHEN** a user who is not the booking's student submits a review
- **THEN** the system returns `403 Forbidden`

#### Scenario: Reject duplicate review
- **WHEN** a student submits a second review for the same booking
- **THEN** the system rejects the duplicate

#### Scenario: Reject out-of-range rating
- **WHEN** a submitted rating is below 1 or above 5
- **THEN** the system rejects the request with a validation error

### Requirement: List reviews for a tutor
The system SHALL expose `GET /api/tutors/:id/reviews` publicly, returning the tutor's reviews with student display information.

#### Scenario: Fetch tutor reviews
- **WHEN** a client requests reviews for an existing tutor
- **THEN** the system returns that tutor's reviews, newest first

#### Scenario: Tutor has no reviews
- **WHEN** a client requests reviews for a tutor without reviews
- **THEN** the system returns an empty list

### Requirement: Maintain tutor rating aggregate
The system SHALL update the tutor's `ratingAverage` and `totalReviews` whenever a review is created.

#### Scenario: Aggregates update after review
- **WHEN** a new review is created
- **THEN** the tutor's average rating and total review count reflect the new review
