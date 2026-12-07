import { Application } from "express";
export declare const swaggerSpec: {
    paths: {
        "/api/showcase/featured-tutors": {
            readonly get: {
                readonly tags: readonly ["Showcase"];
                readonly summary: "Get featured tutors";
                readonly description: "Public endpoint returning up to 8 active tutors ordered by `ratingAverage` descending.";
                readonly responses: {
                    readonly "200": {
                        readonly description: "Featured tutors fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Featured tutors fetched...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly allOf: readonly [{
                                                    readonly $ref: "#/components/schemas/TutorProfile";
                                                }, {
                                                    readonly type: "object";
                                                    readonly properties: {
                                                        readonly user: {
                                                            readonly $ref: "#/components/schemas/UserBasic";
                                                        };
                                                        readonly categoryRef: {
                                                            readonly allOf: readonly [{
                                                                readonly $ref: "#/components/schemas/Category";
                                                            }];
                                                            readonly nullable: true;
                                                        };
                                                    };
                                                }];
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                };
            };
        };
        "/api/showcase/top-rated-subjects": {
            readonly get: {
                readonly tags: readonly ["Showcase"];
                readonly summary: "Get top-rated subjects";
                readonly description: "Public endpoint returning all categories enriched with `tutorCount` and `averageRating`, sorted by `averageRating` descending.";
                readonly responses: {
                    readonly "200": {
                        readonly description: "Top-rated subjects fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Top rated subjects fetched...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly allOf: readonly [{
                                                    readonly $ref: "#/components/schemas/Category";
                                                }, {
                                                    readonly type: "object";
                                                    readonly properties: {
                                                        readonly tutorCount: {
                                                            readonly type: "integer";
                                                            readonly example: 4;
                                                        };
                                                        readonly averageRating: {
                                                            readonly type: "number";
                                                            readonly example: 4.75;
                                                        };
                                                    };
                                                    readonly required: readonly ["tutorCount", "averageRating"];
                                                }];
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                };
            };
        };
        "/api/showcase/testimonials": {
            readonly get: {
                readonly tags: readonly ["Showcase"];
                readonly summary: "Get student testimonials";
                readonly description: "Public endpoint returning up to 10 recent reviews with `rating >= 4`, ordered by `createdAt` descending.";
                readonly responses: {
                    readonly "200": {
                        readonly description: "Testimonials fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Testimonials fetched...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly type: "object";
                                                readonly properties: {
                                                    readonly id: {
                                                        readonly type: "string";
                                                        readonly format: "uuid";
                                                    };
                                                    readonly rating: {
                                                        readonly type: "integer";
                                                        readonly minimum: 4;
                                                        readonly maximum: 5;
                                                    };
                                                    readonly comment: {
                                                        readonly type: "string";
                                                        readonly nullable: true;
                                                    };
                                                    readonly createdAt: {
                                                        readonly type: "string";
                                                        readonly format: "date-time";
                                                    };
                                                    readonly student: {
                                                        readonly type: "object";
                                                        readonly properties: {
                                                            readonly name: {
                                                                readonly type: "string";
                                                            };
                                                            readonly image: {
                                                                readonly type: "string";
                                                                readonly nullable: true;
                                                            };
                                                        };
                                                    };
                                                    readonly tutor: {
                                                        readonly type: "object";
                                                        readonly properties: {
                                                            readonly user: {
                                                                readonly type: "object";
                                                                readonly properties: {
                                                                    readonly name: {
                                                                        readonly type: "string";
                                                                    };
                                                                    readonly image: {
                                                                        readonly type: "string";
                                                                        readonly nullable: true;
                                                                    };
                                                                };
                                                            };
                                                        };
                                                    };
                                                };
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                };
            };
        };
        "/api/admin/users": {
            readonly get: {
                readonly tags: readonly ["Admin"];
                readonly summary: "List all users (ADMIN)";
                readonly description: "Returns all registered users ordered by `createdAt` descending.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Users fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Users fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/AdminUserSummary";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                };
            };
        };
        "/api/admin/users/{id}": {
            readonly patch: {
                readonly tags: readonly ["Admin"];
                readonly summary: "Update user account status (ADMIN)";
                readonly description: "Updates a user's `status` to `ACTIVE`, `SUSPENDED`, or `BANNED`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "User UUID";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["status"];
                                readonly properties: {
                                    readonly status: {
                                        readonly $ref: "#/components/schemas/UserStatus";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "User status updated successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "User status updated successfully...";
                                        };
                                        readonly data: {
                                            readonly type: "object";
                                            readonly properties: {
                                                readonly id: {
                                                    readonly type: "string";
                                                    readonly format: "uuid";
                                                };
                                                readonly name: {
                                                    readonly type: "string";
                                                };
                                                readonly email: {
                                                    readonly type: "string";
                                                    readonly format: "email";
                                                };
                                                readonly role: {
                                                    readonly $ref: "#/components/schemas/UserRole";
                                                };
                                                readonly status: {
                                                    readonly $ref: "#/components/schemas/UserStatus";
                                                };
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/admin/bookings": {
            readonly get: {
                readonly tags: readonly ["Admin"];
                readonly summary: "List all bookings (ADMIN)";
                readonly description: "Returns all platform bookings with `slot`, `student`, `tutor.user`, and `review`, ordered by `createdAt` descending.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Bookings fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Bookings fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/BookingWithRelations";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                };
            };
        };
        "/api/admin/categories": {
            readonly post: {
                readonly tags: readonly ["Admin"];
                readonly summary: "Create a category (ADMIN)";
                readonly description: "Creates a new subject category. If `slug` is omitted, a URL-friendly slug is generated from `name`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["name"];
                                readonly properties: {
                                    readonly name: {
                                        readonly type: "string";
                                        readonly example: "Web Development";
                                    };
                                    readonly slug: {
                                        readonly type: "string";
                                        readonly example: "web-development";
                                    };
                                    readonly description: {
                                        readonly type: "string";
                                        readonly example: "Frontend, backend, and full-stack engineering";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "201": {
                        readonly description: "Category created successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Category is created..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/api/admin/categories/{id}": {
            readonly patch: {
                readonly tags: readonly ["Admin"];
                readonly summary: "Update a category (ADMIN)";
                readonly description: "Updates `name`, `slug`, or `description` for an existing category.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Category UUID";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly name: {
                                        readonly type: "string";
                                    };
                                    readonly slug: {
                                        readonly type: "string";
                                    };
                                    readonly description: {
                                        readonly type: "string";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "Category updated successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Category is updated..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
            readonly delete: {
                readonly tags: readonly ["Admin"];
                readonly summary: "Delete a category (ADMIN)";
                readonly description: "Deletes a category by ID. Fails with `409 Conflict` if any `TutorProfile` references this category.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Category UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Category deleted successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Category is deleted..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/api/reviews": {
            readonly post: {
                readonly tags: readonly ["Reviews"];
                readonly summary: "Submit a review for a completed booking (STUDENT)";
                readonly description: "Creates a review for a `COMPLETED` booking owned by the authenticated student. Each booking can only be reviewed once. Atomically recalculates `ratingAverage` and `totalReviews` on the tutor's `TutorProfile`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["bookingId", "rating"];
                                readonly properties: {
                                    readonly bookingId: {
                                        readonly type: "string";
                                        readonly format: "uuid";
                                        readonly minLength: 1;
                                    };
                                    readonly rating: {
                                        readonly type: "integer";
                                        readonly minimum: 1;
                                        readonly maximum: 5;
                                        readonly example: 5;
                                    };
                                    readonly comment: {
                                        readonly type: "string";
                                        readonly example: "Great session, very patient and clear!";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "201": {
                        readonly description: "Review submitted successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Your review has been submitted...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Review";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/api/student/dashboard": {
            readonly get: {
                readonly tags: readonly ["Student"];
                readonly summary: "Get student dashboard summary (STUDENT)";
                readonly description: "Returns booking counts (`upcoming`, `completed`, `cancelled`) and the next upcoming `CONFIRMED` session for the authenticated student.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Student dashboard fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Student dashboard is fetched...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/StudentDashboard";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                };
            };
        };
        "/api/student/{studentId}": {
            readonly get: {
                readonly tags: readonly ["Student"];
                readonly summary: "Get student by ID (STUDENT)";
                readonly description: "Fetches user records matching `studentId`. Note: the current controller returns the raw array directly from `prisma.user.findMany`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "studentId";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Student User UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Matching user records";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "array";
                                    readonly items: {
                                        readonly $ref: "#/components/schemas/UserFull";
                                    };
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly description: "Error fetching student";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly error: {
                                            readonly type: "string";
                                            readonly example: "The post is not available...";
                                        };
                                        readonly details: {
                                            readonly type: "object";
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        "/api/student": {
            readonly patch: {
                readonly tags: readonly ["Student"];
                readonly summary: "Update own student profile (STUDENT)";
                readonly description: "Updates `name` and `image` for the authenticated student (`req.user.id`). Both `name` and `image` are required by `StudentValidation.update`. Note: the controller responds with HTTP `201`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["name", "image"];
                                readonly properties: {
                                    readonly name: {
                                        readonly type: "string";
                                        readonly example: "Alice Updated";
                                    };
                                    readonly image: {
                                        readonly type: "string";
                                        readonly example: "https://example.com/new-avatar.png";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "201": {
                        readonly description: "Student profile updated";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Your Booking is successfully created...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/UserFull";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/bookings": {
            readonly post: {
                readonly tags: readonly ["Bookings"];
                readonly summary: "Book an available slot (STUDENT)";
                readonly description: "Atomically claims an unbooked `AvailabilitySlot` inside a database transaction, resolves `meetingLink` from `slot.customMeetLink ?? tutor.defaultMeetLink` (400 if neither is set), creates a `CONFIRMED` booking, and sends confirmation emails to both student and tutor (updating `emailSent` to `true` when delivered).";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["slotId"];
                                readonly properties: {
                                    readonly slotId: {
                                        readonly type: "string";
                                        readonly format: "uuid";
                                        readonly minLength: 1;
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "201": {
                        readonly description: "Booking created successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Your Booking is successfully created...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/BookingWithRelations";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
            readonly get: {
                readonly tags: readonly ["Bookings"];
                readonly summary: "List bookings (STUDENT, TUTOR, ADMIN)";
                readonly description: "Returns bookings scoped to the authenticated user's role: STUDENT sees own bookings, TUTOR sees bookings for their `TutorProfile`, and ADMIN sees all bookings. Ordered by `createdAt` descending.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Bookings fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Bookings are fetched...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/BookingWithRelations";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                };
            };
        };
        "/api/bookings/{id}": {
            readonly get: {
                readonly tags: readonly ["Bookings"];
                readonly summary: "Get booking by ID (STUDENT, TUTOR, ADMIN)";
                readonly description: "Returns a single booking with slot, student, tutor, and review details. Accessible only to the booking's student, the booking's tutor, or an ADMIN.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Booking UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Booking fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Booking is fetched...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/BookingWithRelations";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/bookings/{id}/status": {
            readonly patch: {
                readonly tags: readonly ["Bookings"];
                readonly summary: "Update booking status (STUDENT, TUTOR)";
                readonly description: "Transitions a `CONFIRMED` booking to `COMPLETED` or `CANCELLED`. Only the booking's tutor may mark it `COMPLETED` (triggers completion email to student). Either the booking's student or tutor may mark it `CANCELLED` (releases the `AvailabilitySlot` by setting `isBooked = false` and sends cancellation emails to both).";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Booking UUID";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["status"];
                                readonly properties: {
                                    readonly status: {
                                        readonly type: "string";
                                        readonly enum: readonly ["COMPLETED", "CANCELLED"];
                                        readonly example: "COMPLETED";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "Booking status updated successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Booking status is updated...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/BookingWithRelations";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/api/tutor/availability": {
            readonly get: {
                readonly tags: readonly ["Availability"];
                readonly summary: "List own availability slots (TUTOR)";
                readonly description: "Returns all availability slots belonging to the authenticated tutor, ordered by `startTime` ascending. Requires the tutor to have created a `TutorProfile` first.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Availability fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Availability fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/AvailabilitySlot";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
            readonly post: {
                readonly tags: readonly ["Availability"];
                readonly summary: "Create an availability slot (TUTOR)";
                readonly description: "Creates a new availability slot for the authenticated tutor. `endTime` must be strictly after `startTime`. Optional `customMeetLink` overrides the tutor's `defaultMeetLink` for bookings in this slot.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["startTime", "endTime"];
                                readonly properties: {
                                    readonly startTime: {
                                        readonly type: "string";
                                        readonly format: "date-time";
                                        readonly minLength: 1;
                                        readonly example: "2026-12-10T14:00:00.000Z";
                                    };
                                    readonly endTime: {
                                        readonly type: "string";
                                        readonly format: "date-time";
                                        readonly minLength: 1;
                                        readonly example: "2026-12-10T15:00:00.000Z";
                                    };
                                    readonly customMeetLink: {
                                        readonly type: "string";
                                        readonly example: "https://meet.google.com/slot-meet-link";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "201": {
                        readonly description: "Availability slot created successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Availability slot created successfully...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/AvailabilitySlot";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/tutor/availability/{id}": {
            readonly put: {
                readonly tags: readonly ["Availability"];
                readonly summary: "Update an unbooked availability slot (TUTOR)";
                readonly description: "Updates an availability slot owned by the authenticated tutor. Booked slots (`isBooked === true`) cannot be edited (409). `endTime` must remain after `startTime`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "AvailabilitySlot UUID";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly startTime: {
                                        readonly type: "string";
                                        readonly format: "date-time";
                                        readonly minLength: 1;
                                    };
                                    readonly endTime: {
                                        readonly type: "string";
                                        readonly format: "date-time";
                                        readonly minLength: 1;
                                    };
                                    readonly customMeetLink: {
                                        readonly type: "string";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "Availability slot updated successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Availability slot updated successfully...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/AvailabilitySlot";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
            readonly delete: {
                readonly tags: readonly ["Availability"];
                readonly summary: "Delete an unbooked availability slot (TUTOR)";
                readonly description: "Deletes an availability slot owned by the authenticated tutor. Booked slots (`isBooked === true`) cannot be deleted (409).";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "AvailabilitySlot UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Availability slot deleted successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Availability slot deleted successfully...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/AvailabilitySlot";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/api/tutors": {
            readonly get: {
                readonly tags: readonly ["Tutors"];
                readonly summary: "Discover tutors";
                readonly description: "Public endpoint returning active tutors (`user.status === ACTIVE`), ordered by `ratingAverage` descending. Supports text search and filtering by category, max hourly rate, and minimum rating.";
                readonly parameters: readonly [{
                    readonly name: "search";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "string";
                    };
                    readonly description: "Case-insensitive search against tutor name or category name";
                }, {
                    readonly name: "category";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "string";
                    };
                    readonly description: "Filter by category ID, slug, or exact name (case-insensitive)";
                }, {
                    readonly name: "categoryId";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "string";
                    };
                    readonly description: "Alias for `category`";
                }, {
                    readonly name: "maxRate";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "number";
                    };
                    readonly description: "Maximum hourly rate (`hourlyRate <= maxRate`)";
                }, {
                    readonly name: "pricePerHour";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "number";
                    };
                    readonly description: "Alias for `maxRate`";
                }, {
                    readonly name: "minRating";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "number";
                    };
                    readonly description: "Minimum average rating (`ratingAverage >= minRating`)";
                }, {
                    readonly name: "rating";
                    readonly in: "query";
                    readonly required: false;
                    readonly schema: {
                        readonly type: "number";
                    };
                    readonly description: "Alias for `minRating`";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Tutors fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Tutors fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/TutorProfileWithUserAndCategory";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                };
            };
        };
        "/api/tutors/{id}": {
            readonly get: {
                readonly tags: readonly ["Tutors"];
                readonly summary: "Get tutor profile details";
                readonly description: "Public endpoint returning an active tutor's profile, user info, category, reviews (ordered newest first), and upcoming unbooked availability slots (`isBooked = false`, `startTime >= now`).";
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "TutorProfile UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Tutor fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Tutor fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/TutorProfileDetail";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/tutors/{id}/reviews": {
            readonly get: {
                readonly tags: readonly ["Tutors"];
                readonly summary: "Get reviews for a tutor";
                readonly description: "Public endpoint returning all reviews for the given `TutorProfile` ID, ordered by `createdAt` descending, including reviewer `student` (`id`, `name`, `image`).";
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "TutorProfile UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Reviews fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Reviews fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/ReviewWithStudent";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/tutor/profile": {
            readonly put: {
                readonly tags: readonly ["Tutors"];
                readonly summary: "Create or update own tutor profile (TUTOR)";
                readonly description: "Creates or updates the authenticated tutor's `TutorProfile`. On initial creation, `categoryId` and `hourlyRate` are required. On subsequent updates, all fields are optional. `defaultMeetLink` serves as the fallback Google Meet host link when slots do not specify `customMeetLink`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly bio: {
                                        readonly type: "string";
                                        readonly example: "Experienced math & physics tutor.";
                                    };
                                    readonly skills: {
                                        readonly type: "array";
                                        readonly items: {
                                            readonly type: "string";
                                        };
                                        readonly example: readonly ["Calculus", "Physics"];
                                    };
                                    readonly hourlyRate: {
                                        readonly type: "number";
                                        readonly minimum: 0;
                                        readonly example: 40;
                                    };
                                    readonly categoryId: {
                                        readonly type: "string";
                                        readonly format: "uuid";
                                    };
                                    readonly defaultMeetLink: {
                                        readonly type: "string";
                                        readonly example: "https://meet.google.com/abc-defg-hij";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "Tutor profile saved successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Tutor profile saved successfully...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/TutorProfileWithUserAndCategory";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
        };
        "/api/categories": {
            readonly get: {
                readonly tags: readonly ["Categories"];
                readonly summary: "List all categories";
                readonly description: "Public endpoint returning all subject categories (`id`, `name`, `slug`, `description`, `createdAt`, `updatedAt`).";
                readonly responses: {
                    readonly "200": {
                        readonly description: "Categories fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Fetch all Categories ..";
                                        };
                                        readonly data: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/Category";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                };
            };
            readonly post: {
                readonly tags: readonly ["Categories"];
                readonly summary: "Create a category (ADMIN)";
                readonly description: "Admin-only endpoint to create a new subject category. If `slug` is omitted, a URL-friendly slug is generated from `name`.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["name"];
                                readonly properties: {
                                    readonly name: {
                                        readonly type: "string";
                                        readonly minLength: 1;
                                        readonly example: "Web Development";
                                    };
                                    readonly slug: {
                                        readonly type: "string";
                                        readonly minLength: 1;
                                        readonly example: "web-development";
                                    };
                                    readonly description: {
                                        readonly type: "string";
                                        readonly example: "Frontend, backend, and full-stack engineering";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "201": {
                        readonly description: "Category created successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Category is created..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/api/categories/{id}": {
            readonly get: {
                readonly tags: readonly ["Categories"];
                readonly summary: "Get category by ID";
                readonly description: "Public endpoint returning a single category by its UUID (Express route param `:categoryId`).";
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Category UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Category fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Fetch Category ..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                };
            };
            readonly patch: {
                readonly tags: readonly ["Categories"];
                readonly summary: "Update a category (ADMIN)";
                readonly description: "Admin-only endpoint to update `name`, `slug`, or `description` for an existing category.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Category UUID";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly name: {
                                        readonly type: "string";
                                        readonly minLength: 1;
                                    };
                                    readonly slug: {
                                        readonly type: "string";
                                        readonly minLength: 1;
                                    };
                                    readonly description: {
                                        readonly type: "string";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "Category updated successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Category is updated..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly $ref: "#/components/responses/BadRequest";
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
            readonly delete: {
                readonly tags: readonly ["Categories"];
                readonly summary: "Delete a category (ADMIN)";
                readonly description: "Admin-only endpoint to delete a category by ID. Fails with `409 Conflict` if any `TutorProfile` references this category.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly description: "Category UUID";
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Category deleted successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Category is deleted..";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/Category";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                    readonly "404": {
                        readonly $ref: "#/components/responses/NotFound";
                    };
                    readonly "409": {
                        readonly $ref: "#/components/responses/Conflict";
                    };
                };
            };
        };
        "/": {
            readonly get: {
                readonly tags: readonly ["Health"];
                readonly summary: "Health check";
                readonly description: "Returns a plain-text confirmation that the Express server is running.";
                readonly responses: {
                    readonly "200": {
                        readonly description: "Server is running";
                        readonly content: {
                            readonly "text/html": {
                                readonly schema: {
                                    readonly type: "string";
                                    readonly example: "Server is running successfully...";
                                };
                            };
                        };
                    };
                };
            };
        };
        "/api/auth/me": {
            readonly get: {
                readonly tags: readonly ["Auth"];
                readonly summary: "Get authenticated user";
                readonly description: "Returns the currently authenticated ACTIVE user extracted from the Better Auth session (`req.user`). Accessible to any role (STUDENT, TUTOR, ADMIN).";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Authenticated user fetched successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                        readonly message: {
                                            readonly type: "string";
                                            readonly example: "Authenticated user fetched successfully...";
                                        };
                                        readonly data: {
                                            readonly $ref: "#/components/schemas/AuthenticatedUser";
                                        };
                                    };
                                    readonly required: readonly ["success", "message", "data"];
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly $ref: "#/components/responses/Unauthorized";
                    };
                    readonly "403": {
                        readonly $ref: "#/components/responses/Forbidden";
                    };
                };
            };
        };
        "/api/auth/sign-up/email": {
            readonly post: {
                readonly tags: readonly ["Auth"];
                readonly summary: "Register a new user with email and password";
                readonly description: "Handled by Better Auth (`app.all('/api/auth/*splat', toNodeHandler(auth))`). `role` is a required additional field (`STUDENT`, `TUTOR`, or `ADMIN`). `status` defaults to `ACTIVE`. `autoSignIn` and `requireEmailVerification` are disabled.";
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["name", "email", "password", "role"];
                                readonly properties: {
                                    readonly name: {
                                        readonly type: "string";
                                        readonly example: "Alice Student";
                                    };
                                    readonly email: {
                                        readonly type: "string";
                                        readonly format: "email";
                                        readonly example: "alice@example.com";
                                    };
                                    readonly password: {
                                        readonly type: "string";
                                        readonly format: "password";
                                        readonly example: "StrongPass123!";
                                    };
                                    readonly role: {
                                        readonly type: "string";
                                        readonly enum: readonly ["STUDENT", "TUTOR", "ADMIN"];
                                        readonly example: "STUDENT";
                                    };
                                    readonly image: {
                                        readonly type: "string";
                                        readonly example: "https://example.com/avatar.png";
                                    };
                                };
                            };
                            readonly example: {
                                readonly name: "Alice Student";
                                readonly email: "alice@example.com";
                                readonly password: "StrongPass123!";
                                readonly role: "STUDENT";
                                readonly image: "https://example.com/avatar.png";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "User registered successfully (Better Auth response)";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly token: {
                                            readonly type: "string";
                                            readonly nullable: true;
                                        };
                                        readonly user: {
                                            readonly $ref: "#/components/schemas/UserFull";
                                        };
                                    };
                                };
                            };
                        };
                    };
                    readonly "400": {
                        readonly description: "Invalid registration payload or validation error";
                    };
                    readonly "422": {
                        readonly description: "User already exists";
                    };
                };
            };
        };
        "/api/auth/sign-in/email": {
            readonly post: {
                readonly tags: readonly ["Auth"];
                readonly summary: "Sign in with email and password";
                readonly description: "Handled by Better Auth. Validates credentials and sets the `better-auth.session_token` HTTP-only session cookie.";
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["email", "password"];
                                readonly properties: {
                                    readonly email: {
                                        readonly type: "string";
                                        readonly format: "email";
                                        readonly example: "alice@example.com";
                                    };
                                    readonly password: {
                                        readonly type: "string";
                                        readonly format: "password";
                                        readonly example: "StrongPass123!";
                                    };
                                };
                            };
                            readonly example: {
                                readonly email: "alice@example.com";
                                readonly password: "StrongPass123!";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly "200": {
                        readonly description: "Signed in successfully; session cookie set";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly redirect: {
                                            readonly type: "boolean";
                                            readonly example: false;
                                        };
                                        readonly token: {
                                            readonly type: "string";
                                        };
                                        readonly user: {
                                            readonly $ref: "#/components/schemas/UserFull";
                                        };
                                    };
                                };
                            };
                        };
                    };
                    readonly "401": {
                        readonly description: "Invalid email or password";
                    };
                };
            };
        };
        "/api/auth/sign-out": {
            readonly post: {
                readonly tags: readonly ["Auth"];
                readonly summary: "Sign out current session";
                readonly description: "Handled by Better Auth. Invalidates the current session and clears the session cookie.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Signed out successfully";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly success: {
                                            readonly type: "boolean";
                                            readonly example: true;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        "/api/auth/get-session": {
            readonly get: {
                readonly tags: readonly ["Auth"];
                readonly summary: "Get Better Auth session";
                readonly description: "Handled by Better Auth. Returns the active session and user objects, or `null` if unauthenticated.";
                readonly security: readonly [{
                    readonly cookieAuth: readonly [];
                }];
                readonly responses: {
                    readonly "200": {
                        readonly description: "Session object or null";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly nullable: true;
                                    readonly properties: {
                                        readonly session: {
                                            readonly type: "object";
                                        };
                                        readonly user: {
                                            readonly $ref: "#/components/schemas/UserFull";
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    openapi: "3.0.3";
    info: {
        readonly title: "SkillBridge API";
        readonly version: "1.0.0";
        readonly description: "REST API documentation for the SkillBridge tutor booking platform. Supports STUDENT, TUTOR, and ADMIN roles with Better Auth session-cookie authentication, tutor profile & availability management, atomic slot booking with Google Meet link resolution and email notifications, reviews & ratings, and admin oversight.";
    };
    servers: readonly [{
        readonly url: string;
        readonly description: "Local API Server";
    }];
    tags: readonly [{
        readonly name: "Health";
        readonly description: "Server health check";
    }, {
        readonly name: "Auth";
        readonly description: "Authentication & current session endpoints (Better Auth + /api/auth/me)";
    }, {
        readonly name: "Categories";
        readonly description: "Public subject categories";
    }, {
        readonly name: "Tutors";
        readonly description: "Public tutor discovery and tutor profile management";
    }, {
        readonly name: "Availability";
        readonly description: "Tutor availability slot management (TUTOR)";
    }, {
        readonly name: "Bookings";
        readonly description: "Session booking and status lifecycle management";
    }, {
        readonly name: "Student";
        readonly description: "Student dashboard and profile endpoints (STUDENT)";
    }, {
        readonly name: "Reviews";
        readonly description: "Booking reviews and tutor rating aggregation";
    }, {
        readonly name: "Admin";
        readonly description: "Platform administration endpoints (ADMIN)";
    }, {
        readonly name: "Showcase";
        readonly description: "Public landing page showcase endpoints";
    }];
    components: {
        readonly securitySchemes: {
            readonly cookieAuth: {
                readonly type: "apiKey";
                readonly in: "cookie";
                readonly name: "better-auth.session_token";
                readonly description: "Better Auth session cookie set automatically after signing in via POST /api/auth/sign-in/email. In Swagger UI, sign in first via the Auth endpoints so your browser stores the session cookie.";
            };
        };
        readonly schemas: {
            readonly UserRole: {
                readonly type: "string";
                readonly enum: readonly ["STUDENT", "TUTOR", "ADMIN"];
            };
            readonly UserStatus: {
                readonly type: "string";
                readonly enum: readonly ["ACTIVE", "SUSPENDED", "BANNED"];
            };
            readonly BookingStatus: {
                readonly type: "string";
                readonly enum: readonly ["CONFIRMED", "COMPLETED", "CANCELLED"];
            };
            readonly ErrorSource: {
                readonly type: "object";
                readonly properties: {
                    readonly path: {
                        readonly type: "string";
                        readonly example: "rating";
                    };
                    readonly message: {
                        readonly type: "string";
                        readonly example: "Number must be less than or equal to 5";
                    };
                };
                readonly required: readonly ["path", "message"];
            };
            readonly ErrorResponse: {
                readonly type: "object";
                readonly properties: {
                    readonly success: {
                        readonly type: "boolean";
                        readonly example: false;
                    };
                    readonly message: {
                        readonly type: "string";
                        readonly example: "Validation Error";
                    };
                    readonly errorSources: {
                        readonly type: "array";
                        readonly items: {
                            readonly $ref: "#/components/schemas/ErrorSource";
                        };
                    };
                    readonly err: {
                        readonly type: "object";
                        readonly nullable: true;
                    };
                    readonly stack: {
                        readonly type: "string";
                        readonly nullable: true;
                    };
                };
                readonly required: readonly ["success", "message", "errorSources"];
            };
            readonly AuthErrorResponse: {
                readonly type: "object";
                readonly properties: {
                    readonly success: {
                        readonly type: "boolean";
                        readonly example: false;
                    };
                    readonly message: {
                        readonly type: "string";
                        readonly example: "Your are not authenticate!";
                    };
                };
                readonly required: readonly ["success", "message"];
            };
            readonly AuthenticatedUser: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly name: {
                        readonly type: "string";
                        readonly example: "Jane Doe";
                    };
                    readonly email: {
                        readonly type: "string";
                        readonly format: "email";
                        readonly example: "jane@example.com";
                    };
                    readonly role: {
                        readonly $ref: "#/components/schemas/UserRole";
                    };
                    readonly status: {
                        readonly $ref: "#/components/schemas/UserStatus";
                    };
                };
                readonly required: readonly ["id", "name", "email", "role", "status"];
            };
            readonly UserSummary: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly name: {
                        readonly type: "string";
                        readonly example: "Jane Doe";
                    };
                    readonly email: {
                        readonly type: "string";
                        readonly format: "email";
                        readonly example: "jane@example.com";
                    };
                    readonly image: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "https://example.com/avatar.png";
                    };
                    readonly status: {
                        readonly $ref: "#/components/schemas/UserStatus";
                    };
                };
                readonly required: readonly ["id", "name", "email", "status"];
            };
            readonly UserBasic: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly name: {
                        readonly type: "string";
                        readonly example: "Jane Doe";
                    };
                    readonly image: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "https://example.com/avatar.png";
                    };
                };
                readonly required: readonly ["id", "name"];
            };
            readonly UserFull: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly name: {
                        readonly type: "string";
                        readonly example: "Jane Doe";
                    };
                    readonly email: {
                        readonly type: "string";
                        readonly format: "email";
                    };
                    readonly emailVerified: {
                        readonly type: "boolean";
                        readonly example: false;
                    };
                    readonly image: {
                        readonly type: "string";
                        readonly nullable: true;
                    };
                    readonly role: {
                        readonly $ref: "#/components/schemas/UserRole";
                    };
                    readonly status: {
                        readonly $ref: "#/components/schemas/UserStatus";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly updatedAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                };
                readonly required: readonly ["id", "name", "email", "emailVerified", "role", "status", "createdAt", "updatedAt"];
            };
            readonly AdminUserSummary: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly name: {
                        readonly type: "string";
                    };
                    readonly email: {
                        readonly type: "string";
                        readonly format: "email";
                    };
                    readonly image: {
                        readonly type: "string";
                        readonly nullable: true;
                    };
                    readonly role: {
                        readonly $ref: "#/components/schemas/UserRole";
                    };
                    readonly status: {
                        readonly $ref: "#/components/schemas/UserStatus";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly updatedAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                };
                readonly required: readonly ["id", "name", "email", "role", "status", "createdAt", "updatedAt"];
            };
            readonly Category: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly name: {
                        readonly type: "string";
                        readonly example: "Mathematics";
                    };
                    readonly slug: {
                        readonly type: "string";
                        readonly example: "mathematics";
                    };
                    readonly description: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "Algebra, calculus, and linear algebra";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly updatedAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                };
                readonly required: readonly ["id", "name", "slug", "createdAt", "updatedAt"];
            };
            readonly AvailabilitySlot: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly startTime: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly example: "2026-12-10T14:00:00.000Z";
                    };
                    readonly endTime: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly example: "2026-12-10T15:00:00.000Z";
                    };
                    readonly isBooked: {
                        readonly type: "boolean";
                        readonly example: false;
                    };
                    readonly customMeetLink: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "https://meet.google.com/abc-defg-hij";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly tutorId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                };
                readonly required: readonly ["id", "startTime", "endTime", "isBooked", "createdAt", "tutorId"];
            };
            readonly Review: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly rating: {
                        readonly type: "integer";
                        readonly minimum: 1;
                        readonly maximum: 5;
                        readonly example: 5;
                    };
                    readonly comment: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "Very clear explanation!";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly studentId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly tutorId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly bookingId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                };
                readonly required: readonly ["id", "rating", "createdAt", "studentId", "tutorId", "bookingId"];
            };
            readonly ReviewWithStudent: {
                readonly allOf: readonly [{
                    readonly $ref: "#/components/schemas/Review";
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly student: {
                            readonly $ref: "#/components/schemas/UserBasic";
                        };
                    };
                }];
            };
            readonly TutorProfile: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly bio: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "5+ years teaching calculus and physics.";
                    };
                    readonly skills: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                        readonly example: readonly ["Calculus", "Linear Algebra"];
                    };
                    readonly hourlyRate: {
                        readonly type: "number";
                        readonly example: 35;
                    };
                    readonly ratingAverage: {
                        readonly type: "number";
                        readonly example: 4.8;
                    };
                    readonly totalReviews: {
                        readonly type: "integer";
                        readonly example: 12;
                    };
                    readonly defaultMeetLink: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "https://meet.google.com/xyz-uvwx-yz";
                    };
                    readonly availability: {
                        readonly type: "object";
                        readonly nullable: true;
                    };
                    readonly userId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly category: {
                        readonly type: "string";
                        readonly nullable: true;
                    };
                    readonly categoryId: {
                        readonly type: "string";
                        readonly format: "uuid";
                        readonly nullable: true;
                    };
                };
                readonly required: readonly ["id", "skills", "hourlyRate", "ratingAverage", "totalReviews", "userId"];
            };
            readonly TutorProfileWithUserAndCategory: {
                readonly allOf: readonly [{
                    readonly $ref: "#/components/schemas/TutorProfile";
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly user: {
                            readonly $ref: "#/components/schemas/UserSummary";
                        };
                        readonly categoryRef: {
                            readonly allOf: readonly [{
                                readonly $ref: "#/components/schemas/Category";
                            }];
                            readonly nullable: true;
                        };
                    };
                }];
            };
            readonly TutorProfileDetail: {
                readonly allOf: readonly [{
                    readonly $ref: "#/components/schemas/TutorProfileWithUserAndCategory";
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly reviews: {
                            readonly type: "array";
                            readonly items: {
                                readonly $ref: "#/components/schemas/ReviewWithStudent";
                            };
                        };
                        readonly slots: {
                            readonly type: "array";
                            readonly items: {
                                readonly $ref: "#/components/schemas/AvailabilitySlot";
                            };
                        };
                    };
                }];
            };
            readonly Booking: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly meetingLink: {
                        readonly type: "string";
                        readonly nullable: true;
                        readonly example: "https://meet.google.com/abc-defg-hij";
                    };
                    readonly status: {
                        readonly $ref: "#/components/schemas/BookingStatus";
                    };
                    readonly emailSent: {
                        readonly type: "boolean";
                        readonly example: true;
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly updatedAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly scheduledDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly nullable: true;
                    };
                    readonly slotId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly studentId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                    readonly tutorId: {
                        readonly type: "string";
                        readonly format: "uuid";
                    };
                };
                readonly required: readonly ["id", "status", "emailSent", "createdAt", "updatedAt", "slotId", "studentId", "tutorId"];
            };
            readonly BookingWithRelations: {
                readonly allOf: readonly [{
                    readonly $ref: "#/components/schemas/Booking";
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly slot: {
                            readonly $ref: "#/components/schemas/AvailabilitySlot";
                        };
                        readonly student: {
                            readonly type: "object";
                            readonly properties: {
                                readonly id: {
                                    readonly type: "string";
                                    readonly format: "uuid";
                                };
                                readonly name: {
                                    readonly type: "string";
                                };
                                readonly email: {
                                    readonly type: "string";
                                    readonly format: "email";
                                };
                                readonly image: {
                                    readonly type: "string";
                                    readonly nullable: true;
                                };
                            };
                        };
                        readonly tutor: {
                            readonly allOf: readonly [{
                                readonly $ref: "#/components/schemas/TutorProfile";
                            }, {
                                readonly type: "object";
                                readonly properties: {
                                    readonly user: {
                                        readonly type: "object";
                                        readonly properties: {
                                            readonly id: {
                                                readonly type: "string";
                                                readonly format: "uuid";
                                            };
                                            readonly name: {
                                                readonly type: "string";
                                            };
                                            readonly email: {
                                                readonly type: "string";
                                                readonly format: "email";
                                            };
                                            readonly image: {
                                                readonly type: "string";
                                                readonly nullable: true;
                                            };
                                        };
                                    };
                                };
                            }];
                        };
                        readonly review: {
                            readonly allOf: readonly [{
                                readonly $ref: "#/components/schemas/Review";
                            }];
                            readonly nullable: true;
                        };
                    };
                }];
            };
            readonly StudentDashboard: {
                readonly type: "object";
                readonly properties: {
                    readonly counts: {
                        readonly type: "object";
                        readonly properties: {
                            readonly upcoming: {
                                readonly type: "integer";
                                readonly example: 2;
                            };
                            readonly completed: {
                                readonly type: "integer";
                                readonly example: 5;
                            };
                            readonly cancelled: {
                                readonly type: "integer";
                                readonly example: 1;
                            };
                        };
                        readonly required: readonly ["upcoming", "completed", "cancelled"];
                    };
                    readonly nextSession: {
                        readonly type: "object";
                        readonly nullable: true;
                        readonly properties: {
                            readonly id: {
                                readonly type: "string";
                                readonly format: "uuid";
                            };
                            readonly startTime: {
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly endTime: {
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly meetingLink: {
                                readonly type: "string";
                                readonly nullable: true;
                            };
                            readonly tutor: {
                                readonly $ref: "#/components/schemas/UserBasic";
                            };
                        };
                        readonly required: readonly ["id", "startTime", "endTime", "tutor"];
                    };
                };
                readonly required: readonly ["counts", "nextSession"];
            };
        };
        readonly responses: {
            readonly BadRequest: {
                readonly description: "Bad Request — Validation error or invalid input";
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/ErrorResponse";
                        };
                        readonly example: {
                            readonly success: false;
                            readonly message: "Validation Error";
                            readonly errorSources: readonly [{
                                readonly path: "field";
                                readonly message: "Invalid input";
                            }];
                        };
                    };
                };
            };
            readonly Unauthorized: {
                readonly description: "Unauthorized — Missing or invalid Better Auth session";
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/AuthErrorResponse";
                        };
                        readonly example: {
                            readonly success: false;
                            readonly message: "Your are not authenticate!";
                        };
                    };
                };
            };
            readonly Forbidden: {
                readonly description: "Forbidden — Account is not ACTIVE or user role/ownership lacks permission";
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/AuthErrorResponse";
                        };
                        readonly example: {
                            readonly success: false;
                            readonly message: "Forbidden! You don't have permission to access this resources!";
                        };
                    };
                };
            };
            readonly NotFound: {
                readonly description: "Not Found — Requested resource does not exist";
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/ErrorResponse";
                        };
                        readonly example: {
                            readonly success: false;
                            readonly message: "Resource not found";
                            readonly errorSources: readonly [{
                                readonly path: "";
                                readonly message: "Resource not found";
                            }];
                        };
                    };
                };
            };
            readonly Conflict: {
                readonly description: "Conflict — Resource state or uniqueness conflict";
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/ErrorResponse";
                        };
                        readonly example: {
                            readonly success: false;
                            readonly message: "Resource conflict";
                            readonly errorSources: readonly [{
                                readonly path: "";
                                readonly message: "Resource conflict";
                            }];
                        };
                    };
                };
            };
        };
    };
};
export declare const setupSwagger: (app: Application) => void;
//# sourceMappingURL=index.d.ts.map