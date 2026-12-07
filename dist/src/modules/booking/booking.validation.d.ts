import z from "zod";
export declare const BookingValidation: {
    create: z.ZodObject<{
        slotId: z.ZodString;
    }, z.core.$strip>;
    updateStatus: z.ZodObject<{
        status: z.ZodEnum<{
            COMPLETED: "COMPLETED";
            CANCELLED: "CANCELLED";
        }>;
    }, z.core.$strip>;
};
//# sourceMappingURL=booking.validation.d.ts.map