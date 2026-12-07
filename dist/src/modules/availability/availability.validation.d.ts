import z from "zod";
export declare const AvailabilityValidation: {
    create: z.ZodObject<{
        startTime: z.ZodString;
        endTime: z.ZodString;
        customMeetLink: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    update: z.ZodObject<{
        startTime: z.ZodOptional<z.ZodString>;
        endTime: z.ZodOptional<z.ZodString>;
        customMeetLink: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
//# sourceMappingURL=availability.validation.d.ts.map