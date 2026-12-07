export const categorySwagger = {
    "/api/categories": {
        get: {
            tags: ["Categories"],
            summary: "List all categories",
            description: "Public endpoint returning all subject categories (`id`, `name`, `slug`, `description`, `createdAt`, `updatedAt`).",
            responses: {
                "200": {
                    description: "Categories fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Fetch all Categories .." },
                                    data: {
                                        type: "array",
                                        items: { $ref: "#/components/schemas/Category" },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
            },
        },
        post: {
            tags: ["Categories"],
            summary: "Create a category (ADMIN)",
            description: "Admin-only endpoint to create a new subject category. If `slug` is omitted, a URL-friendly slug is generated from `name`.",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["name"],
                            properties: {
                                name: { type: "string", minLength: 1, example: "Web Development" },
                                slug: { type: "string", minLength: 1, example: "web-development" },
                                description: {
                                    type: "string",
                                    example: "Frontend, backend, and full-stack engineering",
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "201": {
                    description: "Category created successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Category is created.." },
                                    data: { $ref: "#/components/schemas/Category" },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "400": { $ref: "#/components/responses/BadRequest" },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
                "409": { $ref: "#/components/responses/Conflict" },
            },
        },
    },
    "/api/categories/{id}": {
        get: {
            tags: ["Categories"],
            summary: "Get category by ID",
            description: "Public endpoint returning a single category by its UUID (Express route param `:categoryId`).",
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "Category UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Category fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Fetch Category .." },
                                    data: { $ref: "#/components/schemas/Category" },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "404": { $ref: "#/components/responses/NotFound" },
            },
        },
        patch: {
            tags: ["Categories"],
            summary: "Update a category (ADMIN)",
            description: "Admin-only endpoint to update `name`, `slug`, or `description` for an existing category.",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "Category UUID",
                },
            ],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                name: { type: "string", minLength: 1 },
                                slug: { type: "string", minLength: 1 },
                                description: { type: "string" },
                            },
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "Category updated successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Category is updated.." },
                                    data: { $ref: "#/components/schemas/Category" },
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
        delete: {
            tags: ["Categories"],
            summary: "Delete a category (ADMIN)",
            description: "Admin-only endpoint to delete a category by ID. Fails with `409 Conflict` if any `TutorProfile` references this category.",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "Category UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Category deleted successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Category is deleted.." },
                                    data: { $ref: "#/components/schemas/Category" },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
                "404": { $ref: "#/components/responses/NotFound" },
                "409": { $ref: "#/components/responses/Conflict" },
            },
        },
    },
};
//# sourceMappingURL=category.swagger.js.map