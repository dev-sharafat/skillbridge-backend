export declare const auth: import("better-auth").Auth<{
    database: (options: import("better-auth").BetterAuthOptions) => import("better-auth").DBAdapter<import("better-auth").BetterAuthOptions>;
    trustedOrigins: string[];
    user: {
        additionalFields: {
            status: {
                type: "string";
                defaultValue: string;
                required: false;
            };
            role: {
                type: "string";
                required: true;
            };
        };
    };
    emailAndPassword: {
        enabled: true;
        autoSignIn: false;
        requireEmailVerification: false;
    };
}>;
//# sourceMappingURL=auth.d.ts.map