export declare const commonResponses: {
    readonly BadRequest: {
        readonly description: "Bad Request — Validation error or invalid input";
        readonly content: {
            readonly "application/json": {
                readonly schema: {
                    readonly $ref: "#/components/schemas/ErrorResponse";
                };
                readonly example: {
                    readonly success: false;
                    readonly message: "Validation Error";
                    readonly errorSources: readonly [{
                        readonly path: "field";
                        readonly message: "Invalid input";
                    }];
                };
            };
        };
    };
    readonly Unauthorized: {
        readonly description: "Unauthorized — Missing or invalid Better Auth session";
        readonly content: {
            readonly "application/json": {
                readonly schema: {
                    readonly $ref: "#/components/schemas/AuthErrorResponse";
                };
                readonly example: {
                    readonly success: false;
                    readonly message: "Your are not authenticate!";
                };
            };
        };
    };
    readonly Forbidden: {
        readonly description: "Forbidden — Account is not ACTIVE or user role/ownership lacks permission";
        readonly content: {
            readonly "application/json": {
                readonly schema: {
                    readonly $ref: "#/components/schemas/AuthErrorResponse";
                };
                readonly example: {
                    readonly success: false;
                    readonly message: "Forbidden! You don't have permission to access this resources!";
                };
            };
        };
    };
    readonly NotFound: {
        readonly description: "Not Found — Requested resource does not exist";
        readonly content: {
            readonly "application/json": {
                readonly schema: {
                    readonly $ref: "#/components/schemas/ErrorResponse";
                };
                readonly example: {
                    readonly success: false;
                    readonly message: "Resource not found";
                    readonly errorSources: readonly [{
                        readonly path: "";
                        readonly message: "Resource not found";
                    }];
                };
            };
        };
    };
    readonly Conflict: {
        readonly description: "Conflict — Resource state or uniqueness conflict";
        readonly content: {
            readonly "application/json": {
                readonly schema: {
                    readonly $ref: "#/components/schemas/ErrorResponse";
                };
                readonly example: {
                    readonly success: false;
                    readonly message: "Resource conflict";
                    readonly errorSources: readonly [{
                        readonly path: "";
                        readonly message: "Resource conflict";
                    }];
                };
            };
        };
    };
};
//# sourceMappingURL=responses.d.ts.map