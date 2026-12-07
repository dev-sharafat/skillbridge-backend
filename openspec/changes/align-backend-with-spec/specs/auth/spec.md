# Spec Delta

## Purpose

Defines how users register, authenticate, retrieve their own identity, and how role-based access controls protect student, tutor, and admin operations.

## ADDED Requirements

### Requirement: User registration and login
The system SHALL allow users to register as `STUDENT` or `TUTOR` and authenticate with email and password, establishing a session.

#### Scenario: Register a student
- **WHEN** a visitor submits valid registration details with role `STUDENT`
- **THEN** the system creates an active student account and returns an authenticated session

#### Scenario: Register a tutor with default meet link
- **WHEN** a visitor registers as `TUTOR` and supplies an optional default Google Meet link
- **THEN** the system creates the tutor account and stores the default meet link for future profile use

#### Scenario: Reject duplicate email
- **WHEN** a visitor registers with an email that already exists
- **THEN** the system rejects the request with a conflict error and does not create an account

#### Scenario: Reject invalid credentials
- **WHEN** a user attempts to log in with an incorrect email or password
- **THEN** the system rejects the request with an authentication error

### Requirement: Current user context
The system SHALL expose `GET /api/auth/me` returning the authenticated user's id, name, email, role, and status.

#### Scenario: Fetch current user
- **WHEN** an authenticated user requests `GET /api/auth/me`
- **THEN** the system returns that user's profile context without a password field

#### Scenario: Unauthenticated request
- **WHEN** a request to `GET /api/auth/me` has no valid session
- **THEN** the system returns `401 Unauthorized`

### Requirement: Role-based access control
The system SHALL enforce role permissions on protected routes and SHALL reject users whose status is `SUSPENDED` or `BANNED` from authenticated actions.

#### Scenario: Deny wrong role
- **WHEN** a student calls a tutor-only or admin-only endpoint
- **THEN** the system returns `403 Forbidden`

#### Scenario: Deny suspended or banned user
- **WHEN** an authenticated user with status `SUSPENDED` or `BANNED` calls a protected endpoint
- **THEN** the system returns `403 Forbidden`

#### Scenario: Allow permitted role
- **WHEN** a user with the required role and `ACTIVE` status calls a protected endpoint
- **THEN** the system processes the request
