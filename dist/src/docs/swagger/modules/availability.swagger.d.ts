export declare const availabilitySwagger: {
    readonly "/api/tutor/availability": {
        readonly get: {
            readonly tags: readonly ["Availability"];
            readonly summary: "List own availability slots (TUTOR)";
            readonly description: "Returns all availability slots belonging to the authenticated tutor, ordered by `startTime` ascending. Requires the tutor to have created a `TutorProfile` first.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Availability fetched successfully";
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
                                        readonly example: "Availability fetched successfully...";
                                    };
                                    readonly data: {
                                        readonly type: "array";
                                        readonly items: {
                                            readonly $ref: "#/components/schemas/AvailabilitySlot";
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
                readonly "404": {
                    readonly $ref: "#/components/responses/NotFound";
                };
            };
        };
        readonly post: {
            readonly tags: readonly ["Availability"];
            readonly summary: "Create an availability slot (TUTOR)";
            readonly description: "Creates a new availability slot for the authenticated tutor. `endTime` must be strictly after `startTime`. Optional `customMeetLink` overrides the tutor's `defaultMeetLink` for bookings in this slot.";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly requestBody: {
                readonly required: true;
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly type: "object";
                            readonly required: readonly ["startTime", "endTime"];
                            readonly properties: {
                                readonly startTime: {
                                    readonly type: "string";
                                    readonly format: "date-time";
                                    readonly minLength: 1;
                                    readonly example: "2026-12-10T14:00:00.000Z";
                                };
                                readonly endTime: {
                                    readonly type: "string";
                                    readonly format: "date-time";
                                    readonly minLength: 1;
                                    readonly example: "2026-12-10T15:00:00.000Z";
                                };
                                readonly customMeetLink: {
                                    readonly type: "string";
                                    readonly example: "https://meet.google.com/slot-meet-link";
                                };
                            };
                        };
                    };
                };
            };
            readonly responses: {
                readonly "201": {
                    readonly description: "Availability slot created successfully";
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
                                        readonly example: "Availability slot created successfully...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/AvailabilitySlot";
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
    readonly "/api/tutor/availability/{id}": {
        readonly put: {
            readonly tags: readonly ["Availability"];
            readonly summary: "Update an unbooked availability slot (TUTOR)";
            readonly description: "Updates an availability slot owned by the authenticated tutor. Booked slots (`isBooked === true`) cannot be edited (409). `endTime` must remain after `startTime`.";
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
                readonly description: "AvailabilitySlot UUID";
            }];
            readonly requestBody: {
                readonly required: true;
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly type: "object";
                            readonly properties: {
                                readonly startTime: {
                                    readonly type: "string";
                                    readonly format: "date-time";
                                    readonly minLength: 1;
                                };
                                readonly endTime: {
                                    readonly type: "string";
                                    readonly format: "date-time";
                                    readonly minLength: 1;
                                };
                                readonly customMeetLink: {
                                    readonly type: "string";
                                };
                            };
                        };
                    };
                };
            };
            readonly responses: {
                readonly "200": {
                    readonly description: "Availability slot updated successfully";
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
                                        readonly example: "Availability slot updated successfully...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/AvailabilitySlot";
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
            readonly tags: readonly ["Availability"];
            readonly summary: "Delete an unbooked availability slot (TUTOR)";
            readonly description: "Deletes an availability slot owned by the authenticated tutor. Booked slots (`isBooked === true`) cannot be deleted (409).";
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
                readonly description: "AvailabilitySlot UUID";
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Availability slot deleted successfully";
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
                                        readonly example: "Availability slot deleted successfully...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/AvailabilitySlot";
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
//# sourceMappingURL=availability.swagger.d.ts.map