import z from "zod";

const create = z.object({
<<<<<<< HEAD
    name: z.string({ error: "Category name is required" }).trim().min(1, "Category name is required"),
    slug: z.string().trim().min(1).optional(),
    description: z.string().optional(),
})
const update = z.object({
    name: z.string().trim().min(1, "Category name cannot be empty").optional(),
    slug: z.string().trim().min(1).optional(),
    description: z.string().optional(),
})

export const CategoryValidation = {
    create, update
}
=======
    name:z.string({error:"Category name is required"})
})
const update = z.object({
    name:z.string().optional()
})
export const CategoryValidation = {
    create,update
}
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
