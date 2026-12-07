export const showcaseSwagger = {
    "/api/showcase/featured-tutors": {
        get: {
            tags: ["Showcase"],
            summary: "Get featured tutors",
            description: "Public endpoint returning up to 8 active tutors ordered by `ratingAverage` descending.",
            responses: {
                "200": {
                    description: "Featured tutors fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Featured tutors fetched..." },
                                    data: {
                                        type: "array",
                                        items: {
                                            allOf: [
                                                { $ref: "#/components/schemas/TutorProfile" },
                                                {
                                                    type: "object",
                                                    properties: {
                                                        user: { $ref: "#/components/schemas/UserBasic" },
                                                        categoryRef: {
                                                            allOf: [{ $ref: "#/components/schemas/Category" }],
                                                            nullable: true,
                                                        },
                                                    },
                                                },
                                            ],
                                        },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
            },
        },
    },
    "/api/showcase/top-rated-subjects": {
        get: {
            tags: ["Showcase"],
            summary: "Get top-rated subjects",
            description: "Public endpoint returning all categories enriched with `tutorCount` and `averageRating`, sorted by `averageRating` descending.",
            responses: {
                "200": {
                    description: "Top-rated subjects fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Top rated subjects fetched...",
                                    },
                                    data: {
                                        type: "array",
                                        items: {
                                            allOf: [
                                                { $ref: "#/components/schemas/Category" },
                                                {
                                                    type: "object",
                                                    properties: {
                                                        tutorCount: { type: "integer", example: 4 },
                                                        averageRating: { type: "number", example: 4.75 },
                                                    },
                                                    required: ["tutorCount", "averageRating"],
                                                },
                                            ],
                                        },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
            },
        },
    },
    "/api/showcase/testimonials": {
        get: {
            tags: ["Showcase"],
            summary: "Get student testimonials",
            description: "Public endpoint returning up to 10 recent reviews with `rating >= 4`, ordered by `createdAt` descending.",
            responses: {
                "200": {
                    description: "Testimonials fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Testimonials fetched..." },
                                    data: {
                                        type: "array",
                                        items: {
                                            type: "object",
                                            properties: {
                                                id: { type: "string", format: "uuid" },
                                                rating: { type: "integer", minimum: 4, maximum: 5 },
                                                comment: { type: "string", nullable: true },
                                                createdAt: { type: "string", format: "date-time" },
                                                student: {
                                                    type: "object",
                                                    properties: {
                                                        name: { type: "string" },
                                                        image: { type: "string", nullable: true },
                                                    },
                                                },
                                                tutor: {
                                                    type: "object",
                                                    properties: {
                                                        user: {
                                                            type: "object",
                                                            properties: {
                                                                name: { type: "string" },
                                                                image: { type: "string", nullable: true },
                                                            },
                                                        },
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
            },
        },
    },
};
//# sourceMappingURL=showcase.swagger.js.map