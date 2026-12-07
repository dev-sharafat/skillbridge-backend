export declare const studentSwagger: {
    readonly "/api/student/dashboard": {
        readonly get: {
            readonly tags: readonly ["Student"];
            readonly summary: "Get student dashboard summary (STUDENT)";
            readonly description: "Returns booking counts (`upcoming`, `completed`, `cancelled`) and the next upcoming `CONFIRMED` session for the authenticated student.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Student dashboard fetched successfully";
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
                                        readonly example: "Student dashboard is fetched...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/StudentDashboard";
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
    readonly "/api/student/{studentId}": {
        readonly get: {
            readonly tags: readonly ["Student"];
            readonly summary: "Get student by ID (STUDENT)";
            readonly description: "Fetches user records matching `studentId`. Note: the current controller returns the raw array directly from `prisma.user.findMany`.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly parameters: readonly [{
                readonly name: "studentId";
                readonly in: "path";
                readonly required: true;
                readonly schema: {
                    readonly type: "string";
                    readonly format: "uuid";
                };
                readonly description: "Student User UUID";
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Matching user records";
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "array";
                                readonly items: {
                                    readonly $ref: "#/components/schemas/UserFull";
                                };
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
                    readonly description: "Error fetching student";
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly error: {
                                        readonly type: "string";
                                        readonly example: "The post is not available...";
                                    };
                                    readonly details: {
                                        readonly type: "object";
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    readonly "/api/student": {
        readonly patch: {
            readonly tags: readonly ["Student"];
            readonly summary: "Update own student profile (STUDENT)";
            readonly description: "Updates `name` and `image` for the authenticated student (`req.user.id`). Both `name` and `image` are required by `StudentValidation.update`. Note: the controller responds with HTTP `201`.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly requestBody: {
                readonly required: true;
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly type: "object";
                            readonly required: readonly ["name", "image"];
                            readonly properties: {
                                readonly name: {
                                    readonly type: "string";
                                    readonly example: "Alice Updated";
                                };
                                readonly image: {
                                    readonly type: "string";
                                    readonly example: "https://example.com/new-avatar.png";
                                };
                            };
                        };
                    };
                };
            };
            readonly responses: {
                readonly "201": {
                    readonly description: "Student profile updated";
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
                                        readonly example: "Your Booking is successfully created...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/UserFull";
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
};
//# sourceMappingURL=student.swagger.d.ts.map