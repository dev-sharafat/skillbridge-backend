import z from "zod";

<<<<<<< HEAD
const upsert = z.object({
    bio: z.string().optional(),
    skills: z.array(z.string()).optional(),
    hourlyRate: z.number().nonnegative().optional(),
    categoryId: z.string().optional(),
    defaultMeetLink: z.string().optional(),
})

export const TutorValidation = {
    upsert
}
=======
const create = z.object({
    bio: z.string().optional(),
    skills: z.array(z.string()),
    pricePerHour: z.number(),
    rating: z.number(),
    availability: z.any(),
    // userId:z.string()

})
const update = z.object({
    bio: z.string().optional(),
    skills: z.array(z.string()).optional(),
    pricePerHour: z.number().optional(),
    rating: z.number().optional(),
    availability: z.any().optional()

})

export const TutorValidation ={
    create,update
}
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
