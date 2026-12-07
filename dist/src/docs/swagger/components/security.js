export const securitySchemes = {
    cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "better-auth.session_token",
        description: "Better Auth session cookie set automatically after signing in via POST /api/auth/sign-in/email. In Swagger UI, sign in first via the Auth endpoints so your browser stores the session cookie.",
    },
};
//# sourceMappingURL=security.js.map