import express from "express"
import { UserRole } from "../../../generated/prisma/enums"
import { auth } from "../../middleware/auth"
import RequestValidator from "../../middleware/request_Validetor"
import { CategoryValidation } from "../category/category.validation"
import { AdminController } from "./admin.controller"
import { AdminValidation } from "./admin.validation"

const adminRoute = express.Router()

adminRoute.use(auth(UserRole.ADMIN))

adminRoute.get("/users", AdminController.getAllUsers)

adminRoute.patch(
    "/users/:id",
    RequestValidator(AdminValidation.updateUserStatus),
    AdminController.updateUserStatus
)

adminRoute.get("/bookings", AdminController.getAllBookings)

adminRoute.post(
    "/categories",
    RequestValidator(CategoryValidation.create),
    AdminController.createCategory
)

adminRoute.patch(
    "/categories/:id",
    RequestValidator(CategoryValidation.update),
    AdminController.updateCategory
)

adminRoute.delete(
    "/categories/:id",
    AdminController.deleteCategory
)

export default adminRoute
