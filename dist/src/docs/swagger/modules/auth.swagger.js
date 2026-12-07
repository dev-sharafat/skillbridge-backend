export const authSwagger = {
    "/": {
        get: {
            tags: ["Health"],
            summary: "Health check",
            description: "Returns a plain-text confirmation that the Express server is running.",
            responses: {
                "200": {
                    description: "Server is running",
                    content: {
                        "text/html": {
                            schema: {
                                type: "string",
                                example: "Server is running successfully...",
                            },
                        },
                    },
                },
            },
        },
    },
    "/api/auth/me": {
        get: {
            tags: ["Auth"],
            summary: "Get authenticated user",
            description: "Returns the currently authenticated ACTIVE user extracted from the Better Auth session (`req.user`). Accessible to any role (STUDENT, TUTOR, ADMIN).",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Authenticated user fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Authenticated user fetched successfully...",
                                    },
                                    data: {
                                        $ref: "#/components/schemas/AuthenticatedUser",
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
    "/api/auth/sign-up/email": {
        post: {
            tags: ["Auth"],
            summary: "Register a new user with email and password",
            description: "Handled by Better Auth (`app.all('/api/auth/*splat', toNodeHandler(auth))`). `role` is a required additional field (`STUDENT`, `TUTOR`, or `ADMIN`). `status` defaults to `ACTIVE`. `autoSignIn` and `requireEmailVerification` are disabled.",
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["name", "email", "password", "role"],
                            properties: {
                                name: {
                                    type: "string",
                                    example: "Alice Student",
                                },
                                email: {
                                    type: "string",
                                    format: "email",
                                    example: "alice@example.com",
                                },
                                password: {
                                    type: "string",
                                    format: "password",
                                    example: "StrongPass123!",
                                },
                                role: {
                                    type: "string",
                                    enum: ["STUDENT", "TUTOR", "ADMIN"],
                                    example: "STUDENT",
                                },
                                image: {
                                    type: "string",
                                    example: "https://example.com/avatar.png",
                                },
                            },
                        },
                        // Complete Request Body Example
                        example: {
                            name: "Alice Student",
                            email: "alice@example.com",
                            password: "StrongPass123!",
                            role: "STUDENT",
                            image: "https://example.com/avatar.png",
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "User registered successfully (Better Auth response)",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    token: { type: "string", nullable: true },
                                    user: {
                                        $ref: "#/components/schemas/UserFull",
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description: "Invalid registration payload or validation error",
                },
                "422": { description: "User already exists" },
            },
        },
    },
    "/api/auth/sign-in/email": {
        post: {
            tags: ["Auth"],
            summary: "Sign in with email and password",
            description: "Handled by Better Auth. Validates credentials and sets the `better-auth.session_token` HTTP-only session cookie.",
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["email", "password"],
                            properties: {
                                email: {
                                    type: "string",
                                    format: "email",
                                    example: "alice@example.com",
                                },
                                password: {
                                    type: "string",
                                    format: "password",
                                    example: "StrongPass123!",
                                },
                            },
                        },
                        // Complete Request Body Example
                        example: {
                            email: "alice@example.com",
                            password: "StrongPass123!",
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "Signed in successfully; session cookie set",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    redirect: { type: "boolean", example: false },
                                    token: { type: "string" },
                                    user: {
                                        $ref: "#/components/schemas/UserFull",
                                    },
                                },
                            },
                        },
                    },
                },
                "401": { description: "Invalid email or password" },
            },
        },
    },
    "/api/auth/sign-out": {
        post: {
            tags: ["Auth"],
            summary: "Sign out current session",
            description: "Handled by Better Auth. Invalidates the current session and clears the session cookie.",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Signed out successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    "/api/auth/get-session": {
        get: {
            tags: ["Auth"],
            summary: "Get Better Auth session",
            description: "Handled by Better Auth. Returns the active session and user objects, or `null` if unauthenticated.",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Session object or null",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                nullable: true,
                                properties: {
                                    session: { type: "object" },
                                    user: {
                                        $ref: "#/components/schemas/UserFull",
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
};
//# sourceMappingURL=auth.swagger.js.map