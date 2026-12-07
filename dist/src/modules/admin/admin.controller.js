import { CategoryServices } from "../category/category.service";
import { AdminService } from "./admin.service";
const getAllUsers = async (req, res) => {
    const result = await AdminService.getAllUsersIntoDb();
    res.status(200).json({ success: true, message: "Users fetched successfully...", data: result });
};
const updateUserStatus = async (req, res) => {
    const result = await AdminService.updateUserStatusIntoDb(req);
    res.status(200).json({ success: true, message: "User status updated successfully...", data: result });
};
const getAllBookings = async (req, res) => {
    const result = await AdminService.getAllBookingsIntoDb();
    res.status(200).json({ success: true, message: "Bookings fetched successfully...", data: result });
};
const createCategory = async (req, res) => {
    const result = await CategoryServices.createNewCategoryIntoDb(req);
    res.status(201).json({ success: true, message: "Category is created..", data: result });
};
const updateCategory = async (req, res) => {
    const result = await CategoryServices.updateCategoryIntoDb(req);
    res.status(200).json({ success: true, message: "Category is updated..", data: result });
};
const deleteCategory = async (req, res) => {
    const result = await CategoryServices.deleteCategoryIntoDb(req);
    res.status(200).json({ success: true, message: "Category is deleted..", data: result });
};
export const AdminController = {
    getAllUsers,
    updateUserStatus,
    getAllBookings,
    createCategory,
    updateCategory,
    deleteCategory,
};
//# sourceMappingURL=admin.controller.js.map