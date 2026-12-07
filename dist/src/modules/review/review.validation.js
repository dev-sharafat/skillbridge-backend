import z from "zod";
const create = z.object({
    bookingId: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    comment: z.string().optional(),
});
export const ReviewValidation = {
    create
};
//# sourceMappingURL=review.validation.js.map