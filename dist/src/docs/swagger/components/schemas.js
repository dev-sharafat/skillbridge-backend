export const schemas = {
    UserRole: {
        type: "string",
        enum: ["STUDENT", "TUTOR", "ADMIN",],
    },
    UserStatus: {
        type: "string",
        enum: ["ACTIVE", "SUSPENDED", "BANNED"],
    },
    BookingStatus: {
        type: "string",
        enum: ["CONFIRMED", "COMPLETED", "CANCELLED"],
    },
    ErrorSource: {
        type: "object",
        properties: {
            path: { type: "string", example: "rating" },
            message: { type: "string", example: "Number must be less than or equal to 5" },
        },
        required: ["path", "message"],
    },
    ErrorResponse: {
        type: "object",
        properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Validation Error" },
            errorSources: {
                type: "array",
                items: { $ref: "#/components/schemas/ErrorSource" },
            },
            err: { type: "object", nullable: true },
            stack: { type: "string", nullable: true },
        },
        required: ["success", "message", "errorSources"],
    },
    AuthErrorResponse: {
        type: "object",
        properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Your are not authenticate!" },
        },
        required: ["success", "message"],
    },
    AuthenticatedUser: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string", example: "Jane Doe" },
            email: { type: "string", format: "email", example: "jane@example.com" },
            role: { $ref: "#/components/schemas/UserRole" },
            status: { $ref: "#/components/schemas/UserStatus" },
        },
        required: ["id", "name", "email", "role", "status"],
    },
    UserSummary: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string", example: "Jane Doe" },
            email: { type: "string", format: "email", example: "jane@example.com" },
            image: { type: "string", nullable: true, example: "https://example.com/avatar.png" },
            status: { $ref: "#/components/schemas/UserStatus" },
        },
        required: ["id", "name", "email", "status"],
    },
    UserBasic: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string", example: "Jane Doe" },
            image: { type: "string", nullable: true, example: "https://example.com/avatar.png" },
        },
        required: ["id", "name"],
    },
    UserFull: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string", example: "Jane Doe" },
            email: { type: "string", format: "email" },
            emailVerified: { type: "boolean", example: false },
            image: { type: "string", nullable: true },
            role: { $ref: "#/components/schemas/UserRole" },
            status: { $ref: "#/components/schemas/UserStatus" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
        },
        required: ["id", "name", "email", "emailVerified", "role", "status", "createdAt", "updatedAt"],
    },
    AdminUserSummary: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            email: { type: "string", format: "email" },
            image: { type: "string", nullable: true },
            role: { $ref: "#/components/schemas/UserRole" },
            status: { $ref: "#/components/schemas/UserStatus" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
        },
        required: ["id", "name", "email", "role", "status", "createdAt", "updatedAt"],
    },
    Category: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string", example: "Mathematics" },
            slug: { type: "string", example: "mathematics" },
            description: { type: "string", nullable: true, example: "Algebra, calculus, and linear algebra" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
        },
        required: ["id", "name", "slug", "createdAt", "updatedAt"],
    },
    AvailabilitySlot: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            startTime: { type: "string", format: "date-time", example: "2026-12-10T14:00:00.000Z" },
            endTime: { type: "string", format: "date-time", example: "2026-12-10T15:00:00.000Z" },
            isBooked: { type: "boolean", example: false },
            customMeetLink: { type: "string", nullable: true, example: "https://meet.google.com/abc-defg-hij" },
            createdAt: { type: "string", format: "date-time" },
            tutorId: { type: "string", format: "uuid" },
        },
        required: ["id", "startTime", "endTime", "isBooked", "createdAt", "tutorId"],
    },
    Review: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            rating: { type: "integer", minimum: 1, maximum: 5, example: 5 },
            comment: { type: "string", nullable: true, example: "Very clear explanation!" },
            createdAt: { type: "string", format: "date-time" },
            studentId: { type: "string", format: "uuid" },
            tutorId: { type: "string", format: "uuid" },
            bookingId: { type: "string", format: "uuid" },
        },
        required: ["id", "rating", "createdAt", "studentId", "tutorId", "bookingId"],
    },
    ReviewWithStudent: {
        allOf: [
            { $ref: "#/components/schemas/Review" },
            {
                type: "object",
                properties: {
                    student: { $ref: "#/components/schemas/UserBasic" },
                },
            },
        ],
    },
    TutorProfile: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            bio: { type: "string", nullable: true, example: "5+ years teaching calculus and physics." },
            skills: { type: "array", items: { type: "string" }, example: ["Calculus", "Linear Algebra"] },
            hourlyRate: { type: "number", example: 35 },
            ratingAverage: { type: "number", example: 4.8 },
            totalReviews: { type: "integer", example: 12 },
            defaultMeetLink: { type: "string", nullable: true, example: "https://meet.google.com/xyz-uvwx-yz" },
            availability: { type: "object", nullable: true },
            userId: { type: "string", format: "uuid" },
            category: { type: "string", nullable: true },
            categoryId: { type: "string", format: "uuid", nullable: true },
        },
        required: ["id", "skills", "hourlyRate", "ratingAverage", "totalReviews", "userId"],
    },
    TutorProfileWithUserAndCategory: {
        allOf: [
            { $ref: "#/components/schemas/TutorProfile" },
            {
                type: "object",
                properties: {
                    user: { $ref: "#/components/schemas/UserSummary" },
                    categoryRef: {
                        allOf: [{ $ref: "#/components/schemas/Category" }],
                        nullable: true,
                    },
                },
            },
        ],
    },
    TutorProfileDetail: {
        allOf: [
            { $ref: "#/components/schemas/TutorProfileWithUserAndCategory" },
            {
                type: "object",
                properties: {
                    reviews: {
                        type: "array",
                        items: { $ref: "#/components/schemas/ReviewWithStudent" },
                    },
                    slots: {
                        type: "array",
                        items: { $ref: "#/components/schemas/AvailabilitySlot" },
                    },
                },
            },
        ],
    },
    Booking: {
        type: "object",
        properties: {
            id: { type: "string", format: "uuid" },
            meetingLink: { type: "string", nullable: true, example: "https://meet.google.com/abc-defg-hij" },
            status: { $ref: "#/components/schemas/BookingStatus" },
            emailSent: { type: "boolean", example: true },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
            scheduledDate: { type: "string", format: "date-time", nullable: true },
            slotId: { type: "string", format: "uuid" },
            studentId: { type: "string", format: "uuid" },
            tutorId: { type: "string", format: "uuid" },
        },
        required: ["id", "status", "emailSent", "createdAt", "updatedAt", "slotId", "studentId", "tutorId"],
    },
    BookingWithRelations: {
        allOf: [
            { $ref: "#/components/schemas/Booking" },
            {
                type: "object",
                properties: {
                    slot: { $ref: "#/components/schemas/AvailabilitySlot" },
                    student: {
                        type: "object",
                        properties: {
                            id: { type: "string", format: "uuid" },
                            name: { type: "string" },
                            email: { type: "string", format: "email" },
                            image: { type: "string", nullable: true },
                        },
                    },
                    tutor: {
                        allOf: [
                            { $ref: "#/components/schemas/TutorProfile" },
                            {
                                type: "object",
                                properties: {
                                    user: {
                                        type: "object",
                                        properties: {
                                            id: { type: "string", format: "uuid" },
                                            name: { type: "string" },
                                            email: { type: "string", format: "email" },
                                            image: { type: "string", nullable: true },
                                        },
                                    },
                                },
                            },
                        ],
                    },
                    review: {
                        allOf: [{ $ref: "#/components/schemas/Review" }],
                        nullable: true,
                    },
                },
            },
        ],
    },
    StudentDashboard: {
        type: "object",
        properties: {
            counts: {
                type: "object",
                properties: {
                    upcoming: { type: "integer", example: 2 },
                    completed: { type: "integer", example: 5 },
                    cancelled: { type: "integer", example: 1 },
                },
                required: ["upcoming", "completed", "cancelled"],
            },
            nextSession: {
                type: "object",
                nullable: true,
                properties: {
                    id: { type: "string", format: "uuid" },
                    startTime: { type: "string", format: "date-time" },
                    endTime: { type: "string", format: "date-time" },
                    meetingLink: { type: "string", nullable: true },
                    tutor: { $ref: "#/components/schemas/UserBasic" },
                },
                required: ["id", "startTime", "endTime", "tutor"],
            },
        },
        required: ["counts", "nextSession"],
    },
};
//# sourceMappingURL=schemas.js.map