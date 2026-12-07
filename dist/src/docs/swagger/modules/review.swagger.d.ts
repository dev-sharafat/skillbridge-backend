export declare const reviewSwagger: {
    readonly "/api/reviews": {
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
};
//# sourceMappingURL=review.swagger.d.ts.map