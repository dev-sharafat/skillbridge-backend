import z from "zod";
const create = z.object({
    name: z.string({ error: "Category name is required" }),
    slug: z.string().optional(),
    description: z.string().optional(),
});
const update = z.object({
    name: z.string().optional(),
    slug: z.string().optional(),
    description: z.string().optional(),
});
export const CategoryValidation = {
    create, update
};
//# sourceMappingURL=category.validation.js.map