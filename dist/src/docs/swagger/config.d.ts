export declare const swaggerBaseConfig: {
    readonly openapi: "3.0.3";
    readonly info: {
        readonly title: "SkillBridge API";
        readonly version: "1.0.0";
        readonly description: "REST API documentation for the SkillBridge tutor booking platform. Supports STUDENT, TUTOR, and ADMIN roles with Better Auth session-cookie authentication, tutor profile & availability management, atomic slot booking with Google Meet link resolution and email notifications, reviews & ratings, and admin oversight.";
    };
    readonly servers: readonly [{
        readonly url: string;
        readonly description: "Local API Server";
    }];
    readonly tags: readonly [{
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
    readonly components: {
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
//# sourceMappingURL=config.d.ts.map