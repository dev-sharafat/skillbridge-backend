import z from "zod";
const create = z.object({
    slotId: z.string().min(1),
});
const updateStatus = z.object({
    status: z.enum(["COMPLETED", "CANCELLED"]),
});
export const BookingValidation = {
    create,
    updateStatus,
};
//# sourceMappingURL=booking.validation.js.map