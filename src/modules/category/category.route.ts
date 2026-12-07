import express from "express"
import { UserRole } from "../../../generated/prisma/enums"
import { auth } from "../../middleware/auth"
import RequestValidator from "../../middleware/request_Validetor"
import { CategoryController } from "./category.controller"
import { CategoryValidation } from "./category.validation"

const categoryRoute = express.Router()

categoryRoute.get(
    "/",
    CategoryController.getAllCategory
)
categoryRoute.get(
    "/:categoryId",
    CategoryController.getCategoryById
)

categoryRoute.post(
    "/",
    auth(UserRole.ADMIN),
    RequestValidator(CategoryValidation.create),
    CategoryController.createNewCategory
)

categoryRoute.patch(
    "/:id",
    auth(UserRole.ADMIN),
    RequestValidator(CategoryValidation.update),
    CategoryController.updateCategory
)

categoryRoute.delete(
    "/:id",
    auth(UserRole.ADMIN),
    CategoryController.deleteCategory
)

export default categoryRoute
