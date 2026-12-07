import z from "zod";
const create = z.object({
    name: z.string({ error: "Category name is required" }).trim().min(1, "Category name is required"),
    slug: z.string().trim().min(1).optional(),
    description: z.string().optional(),
});
const update = z.object({
    name: z.string().trim().min(1, "Category name cannot be empty").optional(),
    slug: z.string().trim().min(1).optional(),
    description: z.string().optional(),
});
export const CategoryValidation = {
    create, update
};
//# sourceMappingURL=category.validation.js.map