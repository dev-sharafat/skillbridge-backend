import express from "express";
import { CategoryController } from "./category.controller";
const categoryRoute = express.Router();
categoryRoute.get("/", CategoryController.getAllCategory);
categoryRoute.get("/:categoryId", CategoryController.getCategoryById);
export default categoryRoute;
//# sourceMappingURL=category.route.js.map