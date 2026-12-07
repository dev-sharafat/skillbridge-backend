export const adminSwagger = {
    "/api/admin/users": {
        get: {
            tags: ["Admin"],
            summary: "List all users (ADMIN)",
            description: "Returns all registered users ordered by `createdAt` descending.",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Users fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Users fetched successfully..." },
                                    data: {
                                        type: "array",
                                        items: { $ref: "#/components/schemas/AdminUserSummary" },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
            },
        },
    },
    "/api/admin/users/{id}": {
        patch: {
            tags: ["Admin"],
            summary: "Update user account status (ADMIN)",
            description: "Updates a user's `status` to `ACTIVE`, `SUSPENDED`, or `BANNED`.",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "User UUID",
                },
            ],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["status"],
                            properties: {
                                status: { $ref: "#/components/schemas/UserStatus" },
                            },
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "User status updated successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "User status updated successfully...",
                                    },
                                    data: {
                                        type: "object",
                                        properties: {
                                            id: { type: "string", format: "uuid" },
                                            name: { type: "string" },
                                            email: { type: "string", format: "email" },
                                            role: { $ref: "#/components/schemas/UserRole" },
                                            status: { $ref: "#/components/schemas/UserStatus" },
                                        },
                                    },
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
            },
        },
    },
    "/api/admin/bookings": {
        get: {
            tags: ["Admin"],
            summary: "List all bookings (ADMIN)",
            description: "Returns all platform bookings with `slot`, `student`, `tutor.user`, and `review`, ordered by `createdAt` descending.",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Bookings fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Bookings fetched successfully..." },
                                    data: {
                                        type: "array",
                                        items: { $ref: "#/components/schemas/BookingWithRelations" },
                                    },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
            },
        },
    },
    "/api/admin/categories": {
        post: {
            tags: ["Admin"],
            summary: "Create a category (ADMIN)",
            description: "Creates a new subject category. If `slug` is omitted, a URL-friendly slug is generated from `name`.",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["name"],
                            properties: {
                                name: { type: "string", example: "Web Development" },
                                slug: { type: "string", example: "web-development" },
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
    "/api/admin/categories/{id}": {
        patch: {
            tags: ["Admin"],
            summary: "Update a category (ADMIN)",
            description: "Updates `name`, `slug`, or `description` for an existing category.",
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
                                name: { type: "string" },
                                slug: { type: "string" },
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
            tags: ["Admin"],
            summary: "Delete a category (ADMIN)",
            description: "Deletes a category by ID. Fails with `409 Conflict` if any `TutorProfile` references this category.",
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
//# sourceMappingURL=admin.swagger.js.map