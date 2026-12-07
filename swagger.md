# Task: Complete SkillBridge Backend API Audit & Modular Swagger Implementation

Act as a Senior Backend Engineer specializing in Node.js, TypeScript, Express.js, Prisma, PostgreSQL, and OpenAPI/Swagger.

I want you to inspect my entire existing SkillBridge backend codebase and implement complete, professional Swagger API documentation for every existing API endpoint.

**IMPORTANT:** My existing source code is the single source of truth. Do not assume that the project documentation and actual implementation are identical.

## 1. Understand the Existing Codebase

Before making any changes:

- Inspect the complete backend project structure.
- Read the package.json, tsconfig.json, Prisma schema, environment configuration, and application entry points.
- Analyze every existing module, route, controller, service, middleware, validation schema, and DTO.
- Identify all API endpoints, HTTP methods, request parameters, request bodies, responses, and authorization requirements.
- Understand the existing business logic and relationships between modules.

Do not modify anything until you understand the existing architecture.

## 2. SkillBridge Project Context

SkillBridge is a tutor booking platform with three roles:

- STUDENT
- TUTOR
- ADMIN

Core business modules include:

- Authentication & User Management
- Tutor Profiles
- Categories & Subjects
- Tutor Discovery
- Availability & Scheduling
- Bookings & Booking Management
- Reviews & Ratings
- Admin Management
- Email Notifications
- Google Meet Integration

These are project concepts, not instructions to create missing modules or endpoints. Document only what actually exists in the codebase.

## 3. Modular Swagger Architecture

Create separate Swagger documentation files for every existing backend module.

Use the following as a suggested structure. Adapt it to the actual project architecture and module names.

```text
src/
  docs/
    swagger/
      index.ts
      config.ts
      components/
        schemas.ts
        responses.ts
        security.ts
      modules/
        auth.swagger.ts
        user.swagger.ts
        tutor.swagger.ts
        category.swagger.ts
        availability.swagger.ts
        booking.swagger.ts
        review.swagger.ts
        admin.swagger.ts
```

Requirements:

- Each module must have its own Swagger documentation file.
- Keep endpoint definitions separated by module.
- Create reusable schemas and common responses.
- Import and combine all module documentation through a central Swagger configuration.
- Do not create unnecessary or duplicate files.
- Follow existing TypeScript and project naming conventions.

## 4. Document Every Existing API

For every existing endpoint, include:

- HTTP method and exact API path.
- Clear summary and detailed description.
- Path parameters.
- Query parameters.
- Required headers.
- Request body with accurate field types and examples.
- Required and optional fields.
- Validation constraints based on existing Zod/validation schemas.
- Successful response schemas and status codes.
- Error response schemas and examples.
- Authentication requirements.
- Role-based authorization requirements.

Document actual request and response structures from the implementation.

Never invent request fields, response properties, status codes, or business rules.

## 5. Authentication & Role-Based Access Control

Configure Swagger authentication based on the existing authentication implementation.

Document:

- Registration and login.
- JWT/token authentication.
- Cookie-based authentication if implemented.
- Protected endpoints.
- STUDENT-only endpoints.
- TUTOR-only endpoints.
- ADMIN-only endpoints.
- Role-based authorization restrictions.

Ensure Swagger UI provides the correct authentication mechanism so protected APIs can be tested directly.

Do not change the existing authentication or authorization implementation.

## 6. SkillBridge Business Logic Documentation

Pay special attention to the following existing workflows wherever they are implemented:

**Tutor Management**
- Tutor profile management.
- Hourly rates and subject categories.
- Default Google Meet host links.
- Tutor discovery and filtering.

**Availability Management**
- Creating availability slots.
- Updating availability.
- Deleting unbooked slots.
- Slot-specific Google Meet links.
- Existing availability restrictions.

**Booking Management**
- Booking an available slot.
- Booking status transitions.
- Student and tutor booking access.
- Booking cancellation.
- Meeting link resolution.
- Booking ownership restrictions.

**Reviews & Ratings**
- Review submission.
- Rating validation.
- Completed-booking restrictions.
- Tutor review retrieval.

**Admin Management**
- User management.
- User verification and account status.
- Booking oversight.
- Category and subject management.

**Email & Google Meet**
- Email notification endpoints, if any.
- Automatic booking confirmation workflows.
- Google Meet link management.

These workflows should be described accurately without changing their implementation.

## 7. Central Swagger UI

Implement a central Swagger UI that combines all module documentation.

Requirements:

- Use OpenAPI 3.x.
- Add project title: SkillBridge API.
- Add a meaningful API description.
- Configure the correct API server URL using existing environment configuration where appropriate.
- Register reusable schemas and security schemes.
- Organize endpoints using module-specific tags.
- Support authenticated API testing.
- Keep the configuration maintainable.

Expose Swagger UI at:

`/api-docs`

Follow the existing route prefix and application structure if they differ.

## 8. Dependencies & Integration

- Inspect existing dependencies before installing anything.
- Install only the necessary Swagger/OpenAPI packages.
- Use TypeScript-compatible packages and types.
- Integrate Swagger into the existing Express application.
- Do not create another server instance.
- Do not change existing routes or API behavior.
- Do not expose environment secrets in Swagger documentation.

## 9. Verification & Quality Assurance

After implementation:

1. Verify that every existing route is documented.
2. Check that every module Swagger file is imported correctly.
3. Verify all schemas and references.
4. Check authentication and role-based security definitions.
5. Run TypeScript compilation.
6. Run the production build.
7. Start the backend and verify `/api-docs`.
8. Confirm that all module endpoints appear in Swagger UI.
9. Fix all Swagger-related errors.

Do not claim successful verification unless the corresponding checks have actually been performed.

## 10. Strict Development Rules

- Preserve the existing backend architecture.
- Preserve all existing business logic.
- Do not modify database models or Prisma schema.
- Do not modify existing API request/response contracts.
- Do not rename or remove existing modules.
- Do not introduce unnecessary abstractions.
- Do not duplicate route implementations.
- Do not create fake endpoints just to complete documentation.
- Do not refactor unrelated code.
- Do not overwrite existing configuration unnecessarily.

**Most importantly:** This is a documentation and integration task, not a backend redevelopment task.

## 11. Final Report

After completing the implementation, provide:

- Modules discovered in the actual codebase.
- Total existing API endpoints discovered.
- Total endpoints documented.
- Module-wise documentation coverage.
- Swagger files created or modified.
- Dependencies installed.
- Swagger UI access URL.
- TypeScript/build verification results.
- Any undocumented endpoints and the reasons.

Complete the entire task across the existing backend. Do not stop after setting up Swagger UI or documenting only a few modules.


After completed all the apis generate a simple api docs for my frontend developer where you need to mentioned your generated all api query, params, body and which api return which data and save it into : `api.md`