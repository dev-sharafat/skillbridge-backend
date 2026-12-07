import z from "zod";
const upsert = z.object({
    bio: z.string().optional(),
    skills: z.array(z.string()).optional(),
    hourlyRate: z.number().nonnegative().optional(),
    categoryId: z.string().optional(),
    defaultMeetLink: z.string().optional(),
});
export const TutorValidation = {
    upsert
};
//# sourceMappingURL=tutor.validation.js.map