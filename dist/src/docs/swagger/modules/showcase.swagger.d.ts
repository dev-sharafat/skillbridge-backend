export declare const showcaseSwagger: {
    readonly "/api/showcase/featured-tutors": {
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
    readonly "/api/showcase/top-rated-subjects": {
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
    readonly "/api/showcase/testimonials": {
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
};
//# sourceMappingURL=showcase.swagger.d.ts.map