# Spec Delta

## Purpose

Defines the public, unauthenticated catalog behavior used by learners to browse tutors, inspect a tutor's details, view categories, and load landing-page showcase data.

## ADDED Requirements

### Requirement: Browse tutors
The system SHALL expose `GET /api/tutors` publicly, returning active tutors and supporting filters for search text (tutor name or subject), category, hourly rate, and rating.

#### Scenario: List tutors without filters
- **WHEN** a client requests `GET /api/tutors`
- **THEN** the system returns the active tutor catalog without requiring authentication

#### Scenario: Filter by subject or tutor name
- **WHEN** a client supplies a search term matching a subject/category or tutor name
- **THEN** the system returns only tutors matching that term

#### Scenario: Filter by category, rate, and rating
- **WHEN** a client supplies category, maximum rate, and/or minimum rating filters
- **THEN** the system returns only tutors satisfying all supplied filters

#### Scenario: Exclude inactive tutors
- **WHEN** a tutor account is not `ACTIVE`
- **THEN** that tutor does not appear in the public catalog

### Requirement: Public tutor detail
The system SHALL expose `GET /api/tutors/:id` publicly, returning the tutor profile together with active reviews and open availability slots.

#### Scenario: Fetch tutor detail as visitor
- **WHEN** an unauthenticated client requests an existing tutor's detail
- **THEN** the system returns the profile, its reviews, and only unbooked future slots

#### Scenario: Unknown tutor
- **WHEN** a client requests a tutor id that does not exist
- **THEN** the system returns `404 Not Found`

### Requirement: Public category listing
The system SHALL expose `GET /api/categories` publicly, returning each category's name, slug, and description.

#### Scenario: List categories
- **WHEN** a client requests `GET /api/categories`
- **THEN** the system returns all categories with name, slug, and description

### Requirement: Landing showcase
The system SHALL expose public endpoints returning featured tutors, top-rated subjects, and student testimonials for the landing page.

#### Scenario: Fetch featured tutors
- **WHEN** a client requests the featured tutors showcase
- **THEN** the system returns a curated list of highly rated active tutors

#### Scenario: Fetch top-rated subjects
- **WHEN** a client requests the top-rated subjects showcase
- **THEN** the system returns categories ranked by tutor rating or review volume

#### Scenario: Fetch testimonials
- **WHEN** a client requests testimonials
- **THEN** the system returns recent high-rated reviews with limited student-identifying data
