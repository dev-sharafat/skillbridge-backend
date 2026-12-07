# Spec Delta

## Purpose

Defines transactional booking lifecycle emails that deliver session and Google Meet details to participants, and the delivery tracking that records whether the confirmation email was sent.

## ADDED Requirements

### Requirement: Booking confirmation email
The system SHALL send a confirmation email containing session time, participant details, and the resolved Google Meet link when a booking is created, and SHALL record whether delivery succeeded.

#### Scenario: Confirmation email sent
- **WHEN** a booking is confirmed successfully
- **THEN** the system sends a confirmation email to the student and marks the booking's `emailSent` true on success

#### Scenario: Email delivery failure recorded
- **WHEN** sending the confirmation email fails
- **THEN** the booking remains created and `emailSent` is recorded as false

#### Scenario: Booking response not blocked by email failure
- **WHEN** email delivery fails after the booking is persisted
- **THEN** the API still returns the successful booking rather than failing the request

### Requirement: Booking lifecycle emails
The system SHALL send emails when a booking is cancelled and when it is completed, informing the relevant participants.

#### Scenario: Cancellation email
- **WHEN** a `CONFIRMED` booking is cancelled
- **THEN** the system notifies the student and tutor of the cancellation

#### Scenario: Completion email
- **WHEN** a tutor marks a booking `COMPLETED`
- **THEN** the system sends a completion message inviting the student to leave a review

### Requirement: Email content includes meeting details
The system SHALL include the booking's resolved meeting link and scheduled time in every email that references the session.

#### Scenario: Meeting link present in email
- **WHEN** a confirmation or reminder email is generated for a booking with a meeting link
- **THEN** the email body contains that link and the session time
