export const reviewSwagger = {
    "/api/reviews": {
        post: {
            tags: ["Reviews"],
            summary: "Submit a review for a completed booking (STUDENT)",
            description: "Creates a review for a `COMPLETED` booking owned by the authenticated student. Each booking can only be reviewed once. Atomically recalculates `ratingAverage` and `totalReviews` on the tutor's `TutorProfile`.",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["bookingId", "rating"],
                            properties: {
                                bookingId: { type: "string", format: "uuid", minLength: 1 },
                                rating: { type: "integer", minimum: 1, maximum: 5, example: 5 },
                                comment: {
                                    type: "string",
                                    example: "Great session, very patient and clear!",
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "201": {
                    description: "Review submitted successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Your review has been submitted...",
                                    },
                                    data: { $ref: "#/components/schemas/Review" },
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
                "409": { $ref: "#/components/responses/Conflict" },
            },
        },
    },
};
//# sourceMappingURL=review.swagger.js.map