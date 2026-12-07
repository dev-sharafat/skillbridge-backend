export declare const securitySchemes: {
    readonly cookieAuth: {
        readonly type: "apiKey";
        readonly in: "cookie";
        readonly name: "better-auth.session_token";
        readonly description: "Better Auth session cookie set automatically after signing in via POST /api/auth/sign-in/email. In Swagger UI, sign in first via the Auth endpoints so your browser stores the session cookie.";
    };
};
//# sourceMappingURL=security.d.ts.map