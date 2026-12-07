export const studentSwagger = {
    "/api/student/dashboard": {
        get: {
            tags: ["Student"],
            summary: "Get student dashboard summary (STUDENT)",
            description: "Returns booking counts (`upcoming`, `completed`, `cancelled`) and the next upcoming `CONFIRMED` session for the authenticated student.",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Student dashboard fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Student dashboard is fetched..." },
                                    data: { $ref: "#/components/schemas/StudentDashboard" },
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
    "/api/student/{studentId}": {
        get: {
            tags: ["Student"],
            summary: "Get student by ID (STUDENT)",
            description: "Fetches user records matching `studentId`. Note: the current controller returns the raw array directly from `prisma.user.findMany`.",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "studentId",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "Student User UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Matching user records",
                    content: {
                        "application/json": {
                            schema: {
                                type: "array",
                                items: { $ref: "#/components/schemas/UserFull" },
                            },
                        },
                    },
                },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
                "404": {
                    description: "Error fetching student",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    error: { type: "string", example: "The post is not available..." },
                                    details: { type: "object" },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    "/api/student": {
        patch: {
            tags: ["Student"],
            summary: "Update own student profile (STUDENT)",
            description: "Updates `name` and `image` for the authenticated student (`req.user.id`). Both `name` and `image` are required by `StudentValidation.update`. Note: the controller responds with HTTP `201`.",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["name", "image"],
                            properties: {
                                name: { type: "string", example: "Alice Updated" },
                                image: { type: "string", example: "https://example.com/new-avatar.png" },
                            },
                        },
                    },
                },
            },
            responses: {
                "201": {
                    description: "Student profile updated",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Your Booking is successfully created...",
                                    },
                                    data: { $ref: "#/components/schemas/UserFull" },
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
};
//# sourceMappingURL=student.swagger.js.map