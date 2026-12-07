export const tutorSwagger = {
    "/api/tutors": {
        get: {
            tags: ["Tutors"],
            summary: "Discover tutors",
            description: "Public endpoint returning active tutors (`user.status === ACTIVE`), ordered by `ratingAverage` descending. Supports text search and filtering by category, max hourly rate, and minimum rating.",
            parameters: [
                {
                    name: "search",
                    in: "query",
                    required: false,
                    schema: { type: "string" },
                    description: "Case-insensitive search against tutor name or category name",
                },
                {
                    name: "category",
                    in: "query",
                    required: false,
                    schema: { type: "string" },
                    description: "Filter by category ID, slug, or exact name (case-insensitive)",
                },
                {
                    name: "categoryId",
                    in: "query",
                    required: false,
                    schema: { type: "string" },
                    description: "Alias for `category`",
                },
                {
                    name: "maxRate",
                    in: "query",
                    required: false,
                    schema: { type: "number" },
                    description: "Maximum hourly rate (`hourlyRate <= maxRate`)",
                },
                {
                    name: "pricePerHour",
                    in: "query",
                    required: false,
                    schema: { type: "number" },
                    description: "Alias for `maxRate`",
                },
                {
                    name: "minRating",
                    in: "query",
                    required: false,
                    schema: { type: "number" },
                    description: "Minimum average rating (`ratingAverage >= minRating`)",
                },
                {
                    name: "rating",
                    in: "query",
                    required: false,
                    schema: { type: "number" },
                    description: "Alias for `minRating`",
                },
            ],
            responses: {
                "200": {
                    description: "Tutors fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Tutors fetched successfully..." },
                                    data: {
                                        type: "array",
                                        items: { $ref: "#/components/schemas/TutorProfileWithUserAndCategory" },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "400": { $ref: "#/components/responses/BadRequest" },
            },
        },
    },
    "/api/tutors/{id}": {
        get: {
            tags: ["Tutors"],
            summary: "Get tutor profile details",
            description: "Public endpoint returning an active tutor's profile, user info, category, reviews (ordered newest first), and upcoming unbooked availability slots (`isBooked = false`, `startTime >= now`).",
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "TutorProfile UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Tutor fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Tutor fetched successfully..." },
                                    data: { $ref: "#/components/schemas/TutorProfileDetail" },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "404": { $ref: "#/components/responses/NotFound" },
            },
        },
    },
    "/api/tutors/{id}/reviews": {
        get: {
            tags: ["Tutors"],
            summary: "Get reviews for a tutor",
            description: "Public endpoint returning all reviews for the given `TutorProfile` ID, ordered by `createdAt` descending, including reviewer `student` (`id`, `name`, `image`).",
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "TutorProfile UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Reviews fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Reviews fetched successfully..." },
                                    data: {
                                        type: "array",
                                        items: { $ref: "#/components/schemas/ReviewWithStudent" },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "404": { $ref: "#/components/responses/NotFound" },
            },
        },
    },
    "/api/tutor/profile": {
        put: {
            tags: ["Tutors"],
            summary: "Create or update own tutor profile (TUTOR)",
            description: "Creates or updates the authenticated tutor's `TutorProfile`. On initial creation, `categoryId` and `hourlyRate` are required. On subsequent updates, all fields are optional. `defaultMeetLink` serves as the fallback Google Meet host link when slots do not specify `customMeetLink`.",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                bio: { type: "string", example: "Experienced math & physics tutor." },
                                skills: {
                                    type: "array",
                                    items: { type: "string" },
                                    example: ["Calculus", "Physics"],
                                },
                                hourlyRate: { type: "number", minimum: 0, example: 40 },
                                categoryId: { type: "string", format: "uuid" },
                                defaultMeetLink: {
                                    type: "string",
                                    example: "https://meet.google.com/abc-defg-hij",
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "Tutor profile saved successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Tutor profile saved successfully..." },
                                    data: { $ref: "#/components/schemas/TutorProfileWithUserAndCategory" },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "400": { $ref: "#/components/responses/BadRequest" },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
                "404": { $ref: "#/components/responses/NotFound" },
            },
        },
    },
};
//# sourceMappingURL=tutor.swagger.js.map