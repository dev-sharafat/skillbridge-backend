import z from "zod";
export declare const TutorValidation: {
    upsert: z.ZodObject<{
        bio: z.ZodOptional<z.ZodString>;
        skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
        hourlyRate: z.ZodOptional<z.ZodNumber>;
        categoryId: z.ZodOptional<z.ZodString>;
        defaultMeetLink: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
//# sourceMappingURL=tutor.validation.d.ts.map