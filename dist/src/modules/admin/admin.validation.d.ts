import z from "zod";
export declare const AdminValidation: {
    updateUserStatus: z.ZodObject<{
        status: z.ZodEnum<{
            ACTIVE: "ACTIVE";
            SUSPENDED: "SUSPENDED";
            BANNED: "BANNED";
        }>;
    }, z.core.$strip>;
};
//# sourceMappingURL=admin.validation.d.ts.map