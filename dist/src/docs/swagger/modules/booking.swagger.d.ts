export declare const bookingSwagger: {
    readonly "/api/bookings": {
        readonly post: {
            readonly tags: readonly ["Bookings"];
            readonly summary: "Book an available slot (STUDENT)";
            readonly description: "Atomically claims an unbooked `AvailabilitySlot` inside a database transaction, resolves `meetingLink` from `slot.customMeetLink ?? tutor.defaultMeetLink` (400 if neither is set), creates a `CONFIRMED` booking, and sends confirmation emails to both student and tutor (updating `emailSent` to `true` when delivered).";
            readonly security: readonly [{
                readonly cookieAuth: readonly [];
            }];
            readonly requestBody: {
                readonly required: true;
                readonly content: {
                    readonly "application/json": {
                        readonly schema: {
                            readonly type: "object";
                            readonly required: readonly ["slotId"];
                            readonly properties: {
                                readonly slotId: {
                                    readonly type: "string";
                                    readonly format: "uuid";
                                    readonly minLength: 1;
                                };
                            };
                        };
                    };
                };
            };
            readonly responses: {
                readonly "201": {
                    readonly description: "Booking created successfully";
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
                                        readonly $ref: "#/components/schemas/BookingWithRelations";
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
        readonly get: {
            readonly tags: readonly ["Bookings"];
            readonly summary: "List bookings (STUDENT, TUTOR, ADMIN)";
            readonly description: "Returns bookings scoped to the authenticated user's role: STUDENT sees own bookings, TUTOR sees bookings for their `TutorProfile`, and ADMIN sees all bookings. Ordered by `createdAt` descending.";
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
                                        readonly example: "Bookings are fetched...";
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
    readonly "/api/bookings/{id}": {
        readonly get: {
            readonly tags: readonly ["Bookings"];
            readonly summary: "Get booking by ID (STUDENT, TUTOR, ADMIN)";
            readonly description: "Returns a single booking with slot, student, tutor, and review details. Accessible only to the booking's student, the booking's tutor, or an ADMIN.";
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
                readonly description: "Booking UUID";
            }];
            readonly responses: {
                readonly "200": {
                    readonly description: "Booking fetched successfully";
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
                                        readonly example: "Booking is fetched...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/BookingWithRelations";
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
    };
    readonly "/api/bookings/{id}/status": {
        readonly patch: {
            readonly tags: readonly ["Bookings"];
            readonly summary: "Update booking status (STUDENT, TUTOR)";
            readonly description: "Transitions a `CONFIRMED` booking to `COMPLETED` or `CANCELLED`. Only the booking's tutor may mark it `COMPLETED` (triggers completion email to student). Either the booking's student or tutor may mark it `CANCELLED` (releases the `AvailabilitySlot` by setting `isBooked = false` and sends cancellation emails to both).";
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
                readonly description: "Booking UUID";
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
                                    readonly type: "string";
                                    readonly enum: readonly ["COMPLETED", "CANCELLED"];
                                    readonly example: "COMPLETED";
                                };
                            };
                        };
                    };
                };
            };
            readonly responses: {
                readonly "200": {
                    readonly description: "Booking status updated successfully";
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
                                        readonly example: "Booking status is updated...";
                                    };
                                    readonly data: {
                                        readonly $ref: "#/components/schemas/BookingWithRelations";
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
    };
};
//# sourceMappingURL=booking.swagger.d.ts.map