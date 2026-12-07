# Spec Delta

## Purpose

Defines administrator-only oversight of users, platform bookings, and academic categories, including status management and category lifecycle.

## ADDED Requirements

### Requirement: List users
The system SHALL expose `GET /api/admin/users` to admins, returning all registered students and tutors with role and status.

#### Scenario: Admin lists users
- **WHEN** an authenticated admin requests the user directory
- **THEN** the system returns all users with role and status

#### Scenario: Non-admin denied
- **WHEN** a student or tutor requests the admin user directory
- **THEN** the system returns `403 Forbidden`

### Requirement: Update user status
The system SHALL expose `PATCH /api/admin/users/:id` allowing an admin to set a user's status to `ACTIVE`, `SUSPENDED`, or `BANNED`.

#### Scenario: Suspend a user
- **WHEN** an admin sets a user's status to `SUSPENDED`
- **THEN** the system persists the status and the user is blocked from protected actions

#### Scenario: Reinstate a user
- **WHEN** an admin sets a suspended or banned user's status to `ACTIVE`
- **THEN** the system restores the user's access

#### Scenario: Reject unknown status
- **WHEN** an admin submits a status outside the allowed set
- **THEN** the system rejects the request with a validation error

### Requirement: Admin booking oversight
The system SHALL expose `GET /api/admin/bookings` to admins, returning all bookings with status and meeting links.

#### Scenario: Admin lists bookings
- **WHEN** an authenticated admin requests all bookings
- **THEN** the system returns every booking with student, tutor, status, and meeting link

### Requirement: Admin category management
The system SHALL expose admin-only `POST /api/admin/categories` and `DELETE /api/admin/categories/:id`, and category creation SHALL require an admin role.

#### Scenario: Admin creates a category
- **WHEN** an admin submits a new category name with an optional slug and description
- **THEN** the system creates the category with a unique slug

#### Scenario: Admin deletes an unused category
- **WHEN** an admin deletes a category that no tutor profile references
- **THEN** the system removes the category

#### Scenario: Reject deleting a category in use
- **WHEN** an admin deletes a category referenced by a tutor profile
- **THEN** the system rejects the deletion with a conflict error

#### Scenario: Non-admin cannot create category
- **WHEN** a student or tutor calls the category creation endpoint
- **THEN** the system returns `403 Forbidden`
