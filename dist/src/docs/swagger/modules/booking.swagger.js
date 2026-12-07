export const bookingSwagger = {
    "/api/bookings": {
        post: {
            tags: ["Bookings"],
            summary: "Book an available slot (STUDENT)",
            description: "Atomically claims an unbooked `AvailabilitySlot` inside a database transaction, resolves `meetingLink` from `slot.customMeetLink ?? tutor.defaultMeetLink` (400 if neither is set), creates a `CONFIRMED` booking, and sends confirmation emails to both student and tutor (updating `emailSent` to `true` when delivered).",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["slotId"],
                            properties: {
                                slotId: { type: "string", format: "uuid", minLength: 1 },
                            },
                        },
                    },
                },
            },
            responses: {
                "201": {
                    description: "Booking created successfully",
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
                                    data: { $ref: "#/components/schemas/BookingWithRelations" },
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
        get: {
            tags: ["Bookings"],
            summary: "List bookings (STUDENT, TUTOR, ADMIN)",
            description: "Returns bookings scoped to the authenticated user's role: STUDENT sees own bookings, TUTOR sees bookings for their `TutorProfile`, and ADMIN sees all bookings. Ordered by `createdAt` descending.",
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
                                    message: { type: "string", example: "Bookings are fetched..." },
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
    "/api/bookings/{id}": {
        get: {
            tags: ["Bookings"],
            summary: "Get booking by ID (STUDENT, TUTOR, ADMIN)",
            description: "Returns a single booking with slot, student, tutor, and review details. Accessible only to the booking's student, the booking's tutor, or an ADMIN.",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "Booking UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Booking fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Booking is fetched..." },
                                    data: { $ref: "#/components/schemas/BookingWithRelations" },
                                },
                                required: ["success", "message", "data"],
                            },
                        },
                    },
                },
                "401": { $ref: "#/components/responses/Unauthorized" },
                "403": { $ref: "#/components/responses/Forbidden" },
                "404": { $ref: "#/components/responses/NotFound" },
            },
        },
    },
    "/api/bookings/{id}/status": {
        patch: {
            tags: ["Bookings"],
            summary: "Update booking status (STUDENT, TUTOR)",
            description: "Transitions a `CONFIRMED` booking to `COMPLETED` or `CANCELLED`. Only the booking's tutor may mark it `COMPLETED` (triggers completion email to student). Either the booking's student or tutor may mark it `CANCELLED` (releases the `AvailabilitySlot` by setting `isBooked = false` and sends cancellation emails to both).",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "Booking UUID",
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
                                status: {
                                    type: "string",
                                    enum: ["COMPLETED", "CANCELLED"],
                                    example: "COMPLETED",
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "Booking status updated successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Booking status is updated..." },
                                    data: { $ref: "#/components/schemas/BookingWithRelations" },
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
    },
};
//# sourceMappingURL=booking.swagger.js.map