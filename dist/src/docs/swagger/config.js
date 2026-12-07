import { configs } from "../../config/config";
import { commonResponses } from "./components/responses";
import { schemas } from "./components/schemas";
import { securitySchemes } from "./components/security";
const port = configs.port || "3000";
const serverUrl = `http://localhost:${port}`;
export const swaggerBaseConfig = {
    openapi: "3.0.3",
    info: {
        title: "SkillBridge API",
        version: "1.0.0",
        description: "REST API documentation for the SkillBridge tutor booking platform. Supports STUDENT, TUTOR, and ADMIN roles with Better Auth session-cookie authentication, tutor profile & availability management, atomic slot booking with Google Meet link resolution and email notifications, reviews & ratings, and admin oversight.",
    },
    servers: [
        {
            url: serverUrl,
            description: "Local API Server",
        },
    ],
    tags: [
        { name: "Health", description: "Server health check" },
        { name: "Auth", description: "Authentication & current session endpoints (Better Auth + /api/auth/me)" },
        { name: "Categories", description: "Public subject categories" },
        { name: "Tutors", description: "Public tutor discovery and tutor profile management" },
        { name: "Availability", description: "Tutor availability slot management (TUTOR)" },
        { name: "Bookings", description: "Session booking and status lifecycle management" },
        { name: "Student", description: "Student dashboard and profile endpoints (STUDENT)" },
        { name: "Reviews", description: "Booking reviews and tutor rating aggregation" },
        { name: "Admin", description: "Platform administration endpoints (ADMIN)" },
        { name: "Showcase", description: "Public landing page showcase endpoints" },
    ],
    components: {
        securitySchemes,
        schemas,
        responses: commonResponses,
    },
};
//# sourceMappingURL=config.js.map