export declare const authSwagger: {
    readonly "/": {
        readonly get: {
            readonly tags: readonly ["Health"];
            readonly summary: "Health check";
            readonly description: "Returns a plain-text confirmation that the Express server is running.";
            readonly responses: {
                readonly "200": {
                    readonly description: "Server is running";
                    readonly content: {
                        readonly "text/html": {
                            readonly schema: {
                                readonly type: "string";
                                readonly example: "Server is running successfully...";
                            };
                        };
                    };
                };
            };
        };
    };
    readonly "/api/auth/me": {
        readonly get: {
            readonly tags: readonly ["Auth"];
            readonly summary: "Get authenticated user";
            readonly description: "Returns the currently authenticated ACTIVE user extracted from the Better Auth session (`req.user`). Accessible to any role (STUDENT, TUTOR, ADMIN).";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Authenticated user fetched successfully";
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
                                        readonly example: "Authenticated user fetched successfully...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/AuthenticatedUser";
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
    readonly "/api/auth/sign-up/email": {
        readonly post: {
            readonly tags: readonly ["Auth"];
            readonly summary: "Register a new user with email and password";
            readonly description: "Handled by Better Auth (`app.all('/api/auth/*splat', toNodeHandler(auth))`). `role` is a required additional field (`STUDENT`, `TUTOR`, or `ADMIN`). `status` defaults to `ACTIVE`. `autoSignIn` and `requireEmailVerification` are disabled.";
            readonly requestBody: {
                readonly required: true;
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly type: "object";
                            readonly required: readonly ["name", "email", "password", "role"];
                            readonly properties: {
                                readonly name: {
                                    readonly type: "string";
                                    readonly example: "Alice Student";
                                };
                                readonly email: {
                                    readonly type: "string";
                                    readonly format: "email";
                                    readonly example: "alice@example.com";
                                };
                                readonly password: {
                                    readonly type: "string";
                                    readonly format: "password";
                                    readonly example: "StrongPass123!";
                                };
                                readonly role: {
                                    readonly type: "string";
                                    readonly enum: readonly ["STUDENT", "TUTOR", "ADMIN"];
                                    readonly example: "STUDENT";
                                };
                                readonly image: {
                                    readonly type: "string";
                                    readonly example: "https://example.com/avatar.png";
                                };
                            };
                        };
                        readonly example: {
                            readonly name: "Alice Student";
                            readonly email: "alice@example.com";
                            readonly password: "StrongPass123!";
                            readonly role: "STUDENT";
                            readonly image: "https://example.com/avatar.png";
                        };
                    };
                };
            };
            readonly responses: {
                readonly "200": {
                    readonly description: "User registered successfully (Better Auth response)";
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly token: {
                                        readonly type: "string";
                                        readonly nullable: true;
                                    };
                                    readonly user: {
                                        readonly $ref: "#/components/schemas/UserFull";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly "400": {
                    readonly description: "Invalid registration payload or validation error";
                };
                readonly "422": {
                    readonly description: "User already exists";
                };
            };
        };
    };
    readonly "/api/auth/sign-in/email": {
        readonly post: {
            readonly tags: readonly ["Auth"];
            readonly summary: "Sign in with email and password";
            readonly description: "Handled by Better Auth. Validates credentials and sets the `better-auth.session_token` HTTP-only session cookie.";
            readonly requestBody: {
                readonly required: true;
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly type: "object";
                            readonly required: readonly ["email", "password"];
                            readonly properties: {
                                readonly email: {
                                    readonly type: "string";
                                    readonly format: "email";
                                    readonly example: "alice@example.com";
                                };
                                readonly password: {
                                    readonly type: "string";
                                    readonly format: "password";
                                    readonly example: "StrongPass123!";
                                };
                            };
                        };
                        readonly example: {
                            readonly email: "alice@example.com";
                            readonly password: "StrongPass123!";
                        };
                    };
                };
            };
            readonly responses: {
                readonly "200": {
                    readonly description: "Signed in successfully; session cookie set";
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly redirect: {
                                        readonly type: "boolean";
                                        readonly example: false;
                                    };
                                    readonly token: {
                                        readonly type: "string";
                                    };
                                    readonly user: {
                                        readonly $ref: "#/components/schemas/UserFull";
                                    };
                                };
                            };
                        };
                    };
                };
                readonly "401": {
                    readonly description: "Invalid email or password";
                };
            };
        };
    };
    readonly "/api/auth/sign-out": {
        readonly post: {
            readonly tags: readonly ["Auth"];
            readonly summary: "Sign out current session";
            readonly description: "Handled by Better Auth. Invalidates the current session and clears the session cookie.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Signed out successfully";
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly success: {
                                        readonly type: "boolean";
                                        readonly example: true;
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    readonly "/api/auth/get-session": {
        readonly get: {
            readonly tags: readonly ["Auth"];
            readonly summary: "Get Better Auth session";
            readonly description: "Handled by Better Auth. Returns the active session and user objects, or `null` if unauthenticated.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Session object or null";
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly nullable: true;
                                readonly properties: {
                                    readonly session: {
                                        readonly type: "object";
                                    };
                                    readonly user: {
                                        readonly $ref: "#/components/schemas/UserFull";
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
};
//# sourceMappingURL=auth.swagger.d.ts.map