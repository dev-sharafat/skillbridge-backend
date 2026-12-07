# SkillBridge Frontend API Guide

Base URL: `http://localhost:3000` (or `PORT` from `.env`)  
Interactive Swagger UI: `http://localhost:3000/api-docs`  
OpenAPI JSON Spec: `http://localhost:3000/api-docs/swagger.json`

## Authentication Notes

- Authentication uses **Better Auth** session cookies (`better-auth.session_token`).
- Frontend requests to protected endpoints must send credentials (`credentials: "include"` in `fetch` or `withCredentials: true` in Axios).
- Roles: `STUDENT`, `TUTOR`, `ADMIN`.
- Account statuses: `ACTIVE`, `SUSPENDED`, `BANNED` (non-`ACTIVE` accounts receive `403 Forbidden`).

---

## 1. Health & Auth

### `GET /`
- **Auth:** Public
- **Returns:** Plain text `"Server is running successfully..."`

### `POST /api/auth/sign-up/email`
- **Auth:** Public (Better Auth)
- **Body:**
  ```json
  {
    "name": "Alice Student",
    "email": "alice@example.com",
    "password": "StrongPass123!",
    "role": "STUDENT",
    "image": "https://example.com/avatar.png"
  }
  ```
  - Required: `name`, `email`, `password`, `role` (`"STUDENT" | "TUTOR" | "ADMIN"`)
  - Optional: `image`
- **Returns:** `{ token: string | null, user: User }`

### `POST /api/auth/sign-in/email`
- **Auth:** Public (Better Auth)
- **Body:**
  ```json
  {
    "email": "alice@example.com",
    "password": "StrongPass123!"
  }
  ```
- **Returns:** `{ redirect: boolean, token: string, user: User }` (sets `better-auth.session_token` cookie)

### `POST /api/auth/sign-out`
- **Auth:** Authenticated (cookie)
- **Returns:** `{ success: true }`

### `GET /api/auth/get-session`
- **Auth:** Session cookie
- **Returns:** `{ session: Session, user: User } | null`

### `GET /api/auth/me`
- **Auth:** Any `ACTIVE` authenticated user (`STUDENT`, `TUTOR`, `ADMIN`)
- **Returns:**
  ```json
  {
    "success": true,
    "message": "Authenticated user fetched successfully...",
    "data": {
      "id": "uuid",
      "name": "Alice Student",
      "email": "alice@example.com",
      "role": "STUDENT",
      "status": "ACTIVE"
    }
  }
  ```

---

## 2. Categories

### `GET /api/categories`
- **Auth:** Public
- **Returns:**
  ```json
  {
    "success": true,
    "message": "Fetch all Categories ..",
    "data": [
      {
        "id": "uuid",
        "name": "Mathematics",
        "slug": "mathematics",
        "description": "Algebra and calculus"
      }
    ]
  }
  ```

### `GET /api/categories/:categoryId`
- **Auth:** Public
- **Path Params:** `categoryId` (Category UUID)
- **Returns:** `{ success: true, message: "Fetch Category ..", data: Category }`

---

## 3. Tutors (Public Discovery & Tutor Profile)

### `GET /api/tutors`
- **Auth:** Public
- **Query Params (all optional):**
  - `search` (`string`) — matches tutor `user.name` or `categoryRef.name` (case-insensitive)
  - `category` or `categoryId` (`string`) — matches category `id`, `slug`, or `name` (case-insensitive)
  - `maxRate` or `pricePerHour` (`number`) — filters `hourlyRate <= maxRate`
  - `minRating` or `rating` (`number`) — filters `ratingAverage >= minRating`
- **Returns:** `{ success: true, message: "Tutors fetched successfully...", data: TutorProfile[] }` (includes `user: { id, name, email, image, status }` and `categoryRef`, ordered by `ratingAverage` desc)

### `GET /api/tutors/:id`
- **Auth:** Public
- **Path Params:** `id` (TutorProfile UUID)
- **Returns:** `{ success: true, message: "Tutor fetched successfully...", data: TutorProfile }`
  - Includes `user`, `categoryRef`, `reviews` (with `student: { id, name, image }`), and upcoming unbooked `slots` (`isBooked: false`, `startTime >= now`).

### `GET /api/tutors/:id/reviews`
- **Auth:** Public
- **Path Params:** `id` (TutorProfile UUID)
- **Returns:** `{ success: true, message: "Reviews fetched successfully...", data: Review[] }` (includes `student: { id, name, image }`, ordered newest first)

### `PUT /api/tutor/profile`
- **Auth:** `TUTOR`
- **Body:**
  ```json
  {
    "bio": "5+ years teaching calculus.",
    "skills": ["Calculus", "Linear Algebra"],
    "hourlyRate": 40,
    "categoryId": "uuid",
    "defaultMeetLink": "https://meet.google.com/abc-defg-hij"
  }
  ```
  - On first creation: `categoryId` and `hourlyRate` (>= 0) are required.
  - On update: all fields are optional.
- **Returns:** `{ success: true, message: "Tutor profile saved successfully...", data: TutorProfile }` (includes `user` and `categoryRef`)

---

## 4. Availability (`TUTOR`)

### `GET /api/tutor/availability`
- **Auth:** `TUTOR`
- **Returns:** `{ success: true, message: "Availability fetched successfully...", data: AvailabilitySlot[] }` (ordered by `startTime` asc)

### `POST /api/tutor/availability`
- **Auth:** `TUTOR`
- **Body:**
  ```json
  {
    "startTime": "2026-12-10T14:00:00.000Z",
    "endTime": "2026-12-10T15:00:00.000Z",
    "customMeetLink": "https://meet.google.com/slot-meet-link"
  }
  ```
  - Required: `startTime`, `endTime` (`endTime` must be after `startTime`)
  - Optional: `customMeetLink`
- **Returns (201):** `{ success: true, message: "Availability slot created successfully...", data: AvailabilitySlot }`

### `PUT /api/tutor/availability/:id`
- **Auth:** `TUTOR` (slot owner only; unbooked slots only)
- **Path Params:** `id` (AvailabilitySlot UUID)
- **Body:** `{ startTime?, endTime?, customMeetLink? }`
- **Returns:** `{ success: true, message: "Availability slot updated successfully...", data: AvailabilitySlot }`

### `DELETE /api/tutor/availability/:id`
- **Auth:** `TUTOR` (slot owner only; unbooked slots only)
- **Path Params:** `id` (AvailabilitySlot UUID)
- **Returns:** `{ success: true, message: "Availability slot deleted successfully...", data: AvailabilitySlot }`

---

## 5. Bookings

### `POST /api/bookings`
- **Auth:** `STUDENT`
- **Body:** `{ "slotId": "uuid" }`
- **Notes:** Resolves `meetingLink` from `slot.customMeetLink ?? tutor.defaultMeetLink` (returns `400` if neither exists). Sends confirmation email to student & tutor.
- **Returns (201):** `{ success: true, message: "Your Booking is successfully created...", data: BookingWithRelations }`

### `GET /api/bookings`
- **Auth:** `STUDENT`, `TUTOR`, `ADMIN`
- **Notes:** Students see own bookings; tutors see bookings for their profile; admins see all bookings.
- **Returns:** `{ success: true, message: "Bookings are fetched...", data: BookingWithRelations[] }`

### `GET /api/bookings/:id`
- **Auth:** `STUDENT`, `TUTOR`, `ADMIN` (must be booking's student, tutor, or an admin)
- **Path Params:** `id` (Booking UUID)
- **Returns:** `{ success: true, message: "Booking is fetched...", data: BookingWithRelations }`

### `PATCH /api/bookings/:id/status`
- **Auth:** `STUDENT`, `TUTOR`
- **Path Params:** `id` (Booking UUID)
- **Body:** `{ "status": "COMPLETED" | "CANCELLED" }`
  - `COMPLETED`: only the booking's tutor; only from `CONFIRMED`.
  - `CANCELLED`: booking's student or tutor; only from `CONFIRMED` (frees the slot `isBooked = false`).
- **Returns:** `{ success: true, message: "Booking status is updated...", data: BookingWithRelations }`

---

## 6. Student (`STUDENT`)

### `GET /api/student/dashboard`
- **Auth:** `STUDENT`
- **Returns:**
  ```json
  {
    "success": true,
    "message": "Student dashboard is fetched...",
    "data": {
      "counts": { "upcoming": 2, "completed": 5, "cancelled": 1 },
      "nextSession": {
        "id": "uuid",
        "startTime": "2026-12-10T14:00:00.000Z",
        "endTime": "2026-12-10T15:00:00.000Z",
        "meetingLink": "https://meet.google.com/abc-defg-hij",
        "tutor": { "id": "uuid", "name": "Tutor Name", "image": null }
      }
    }
  }
  ```

### `GET /api/student/:studentId`
- **Auth:** `STUDENT`
- **Path Params:** `studentId` (User UUID)
- **Returns:** Raw `User[]` array (note: not wrapped in `{ success, message, data }`)

### `PATCH /api/student`
- **Auth:** `STUDENT`
- **Body:** `{ "name": "Alice Updated", "image": "https://example.com/avatar.png" }` (both required)
- **Returns (201):** `{ success: true, message: "Your Booking is successfully created...", data: User }`

---

## 7. Reviews (`STUDENT`)

### `POST /api/reviews`
- **Auth:** `STUDENT` (must own the booking; booking must be `COMPLETED` and not yet reviewed)
- **Body:**
  ```json
  {
    "bookingId": "uuid",
    "rating": 5,
    "comment": "Very helpful session!"
  }
  ```
  - Required: `bookingId`, `rating` (integer `1` to `5`)
  - Optional: `comment`
- **Returns (201):** `{ success: true, message: "Your review has been submitted...", data: Review }`

---

## 8. Admin (`ADMIN`)

### `GET /api/admin/users`
- **Auth:** `ADMIN`
- **Returns:** `{ success: true, message: "Users fetched successfully...", data: AdminUserSummary[] }`

### `PATCH /api/admin/users/:id`
- **Auth:** `ADMIN`
- **Path Params:** `id` (User UUID)
- **Body:** `{ "status": "ACTIVE" | "SUSPENDED" | "BANNED" }`
- **Returns:** `{ success: true, message: "User status updated successfully...", data: { id, name, email, role, status } }`

### `GET /api/admin/bookings`
- **Auth:** `ADMIN`
- **Returns:** `{ success: true, message: "Bookings fetched successfully...", data: BookingWithRelations[] }`

### `POST /api/admin/categories`
- **Auth:** `ADMIN`
- **Body:** `{ "name": "Web Development", "slug": "web-development", "description": "..." }` (`name` required; `slug` and `description` optional)
- **Returns (201):** `{ success: true, message: "Category is created..", data: Category }`

### `PATCH /api/admin/categories/:id`
- **Auth:** `ADMIN`
- **Path Params:** `id` (Category UUID)
- **Body:** `{ "name"?: string, "slug"?: string, "description"?: string }`
- **Returns:** `{ success: true, message: "Category is updated..", data: Category }`

### `DELETE /api/admin/categories/:id`
- **Auth:** `ADMIN`
- **Path Params:** `id` (Category UUID)
- **Returns:** `{ success: true, message: "Category is deleted..", data: Category }` (returns `409` if in use by a tutor)

---

## 9. Showcase (Public Landing Page)

### `GET /api/showcase/featured-tutors`
- **Auth:** Public
- **Returns:** `{ success: true, message: "Featured tutors fetched...", data: TutorProfile[] }` (up to 8 active tutors ordered by `ratingAverage` desc, with `user: { id, name, image }` and `categoryRef`)

### `GET /api/showcase/top-rated-subjects`
- **Auth:** Public
- **Returns:** `{ success: true, message: "Top rated subjects fetched...", data: Array<Category & { tutorCount: number, averageRating: number }> }`

### `GET /api/showcase/testimonials`
- **Auth:** Public
- **Returns:** `{ success: true, message: "Testimonials fetched...", data: Testimonial[] }` (up to 10 reviews with `rating >= 4`, ordered newest first)
