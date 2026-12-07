export const availabilitySwagger = {
    "/api/tutor/availability": {
        get: {
            tags: ["Availability"],
            summary: "List own availability slots (TUTOR)",
            description: "Returns all availability slots belonging to the authenticated tutor, ordered by `startTime` ascending. Requires the tutor to have created a `TutorProfile` first.",
            security: [{ cookieAuth: [] }],
            responses: {
                "200": {
                    description: "Availability fetched successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: { type: "string", example: "Availability fetched successfully..." },
                                    data: {
                                        type: "array",
                                        items: { $ref: "#/components/schemas/AvailabilitySlot" },
                                    },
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
        post: {
            tags: ["Availability"],
            summary: "Create an availability slot (TUTOR)",
            description: "Creates a new availability slot for the authenticated tutor. `endTime` must be strictly after `startTime`. Optional `customMeetLink` overrides the tutor's `defaultMeetLink` for bookings in this slot.",
            security: [{ cookieAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["startTime", "endTime"],
                            properties: {
                                startTime: {
                                    type: "string",
                                    format: "date-time",
                                    minLength: 1,
                                    example: "2026-12-10T14:00:00.000Z",
                                },
                                endTime: {
                                    type: "string",
                                    format: "date-time",
                                    minLength: 1,
                                    example: "2026-12-10T15:00:00.000Z",
                                },
                                customMeetLink: {
                                    type: "string",
                                    example: "https://meet.google.com/slot-meet-link",
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "201": {
                    description: "Availability slot created successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Availability slot created successfully...",
                                    },
                                    data: { $ref: "#/components/schemas/AvailabilitySlot" },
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
    "/api/tutor/availability/{id}": {
        put: {
            tags: ["Availability"],
            summary: "Update an unbooked availability slot (TUTOR)",
            description: "Updates an availability slot owned by the authenticated tutor. Booked slots (`isBooked === true`) cannot be edited (409). `endTime` must remain after `startTime`.",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "AvailabilitySlot UUID",
                },
            ],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                startTime: { type: "string", format: "date-time", minLength: 1 },
                                endTime: { type: "string", format: "date-time", minLength: 1 },
                                customMeetLink: { type: "string" },
                            },
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "Availability slot updated successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Availability slot updated successfully...",
                                    },
                                    data: { $ref: "#/components/schemas/AvailabilitySlot" },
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
            tags: ["Availability"],
            summary: "Delete an unbooked availability slot (TUTOR)",
            description: "Deletes an availability slot owned by the authenticated tutor. Booked slots (`isBooked === true`) cannot be deleted (409).",
            security: [{ cookieAuth: [] }],
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    schema: { type: "string", format: "uuid" },
                    description: "AvailabilitySlot UUID",
                },
            ],
            responses: {
                "200": {
                    description: "Availability slot deleted successfully",
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    success: { type: "boolean", example: true },
                                    message: {
                                        type: "string",
                                        example: "Availability slot deleted successfully...",
                                    },
                                    data: { $ref: "#/components/schemas/AvailabilitySlot" },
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
//# sourceMappingURL=availability.swagger.js.map