import z from "zod";
const create = z.object({
    startTime: z.string().min(1),
    endTime: z.string().min(1),
    customMeetLink: z.string().optional(),
});
const update = z.object({
    startTime: z.string().min(1).optional(),
    endTime: z.string().min(1).optional(),
    customMeetLink: z.string().optional(),
});
export const AvailabilityValidation = {
    create,
    update,
};
//# sourceMappingURL=availability.validation.js.map