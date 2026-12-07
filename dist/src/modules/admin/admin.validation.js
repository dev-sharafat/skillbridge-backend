import z from "zod";
const updateUserStatus = z.object({
    status: z.enum(["ACTIVE", "SUSPENDED", "BANNED"]),
});
export const AdminValidation = {
    updateUserStatus,
};
//# sourceMappingURL=admin.validation.js.map