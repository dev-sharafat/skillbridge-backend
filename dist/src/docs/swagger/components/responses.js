export const commonResponses = {
    BadRequest: {
        description: "Bad Request — Validation error or invalid input",
        content: {
            "application/json": {
                schema: {
                    $ref: "#/components/schemas/ErrorResponse",
                },
                example: {
                    success: false,
                    message: "Validation Error",
                    errorSources: [
                        {
                            path: "field",
                            message: "Invalid input",
                        },
                    ],
                },
            },
        },
    },
    Unauthorized: {
        description: "Unauthorized — Missing or invalid Better Auth session",
        content: {
            "application/json": {
                schema: {
                    $ref: "#/components/schemas/AuthErrorResponse",
                },
                example: {
                    success: false,
                    message: "Your are not authenticate!",
                },
            },
        },
    },
    Forbidden: {
        description: "Forbidden — Account is not ACTIVE or user role/ownership lacks permission",
        content: {
            "application/json": {
                schema: {
                    $ref: "#/components/schemas/AuthErrorResponse",
                },
                example: {
                    success: false,
                    message: "Forbidden! You don't have permission to access this resources!",
                },
            },
        },
    },
    NotFound: {
        description: "Not Found — Requested resource does not exist",
        content: {
            "application/json": {
                schema: {
                    $ref: "#/components/schemas/ErrorResponse",
                },
                example: {
                    success: false,
                    message: "Resource not found",
                    errorSources: [
                        {
                            path: "",
                            message: "Resource not found",
                        },
                    ],
                },
            },
        },
    },
    Conflict: {
        description: "Conflict — Resource state or uniqueness conflict",
        content: {
            "application/json": {
                schema: {
                    $ref: "#/components/schemas/ErrorResponse",
                },
                example: {
                    success: false,
                    message: "Resource conflict",
                    errorSources: [
                        {
                            path: "",
                            message: "Resource conflict",
                        },
                    ],
                },
            },
        },
    },
};
//# sourceMappingURL=responses.js.map