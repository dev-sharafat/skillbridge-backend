export declare const tutorSwagger: {
    readonly "/api/tutors": {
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
    readonly "/api/tutors/{id}": {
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
    readonly "/api/tutors/{id}/reviews": {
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
    readonly "/api/tutor/profile": {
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
};
//# sourceMappingURL=tutor.swagger.d.ts.map