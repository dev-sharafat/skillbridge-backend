export declare const adminSwagger: {
    readonly "/api/admin/users": {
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
    readonly "/api/admin/users/{id}": {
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
    readonly "/api/admin/bookings": {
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
    readonly "/api/admin/categories": {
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
    readonly "/api/admin/categories/{id}": {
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
};
//# sourceMappingURL=admin.swagger.d.ts.map