export declare const categorySwagger: {
    readonly "/api/categories": {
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
    readonly "/api/categories/{id}": {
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
};
//# sourceMappingURL=category.swagger.d.ts.map