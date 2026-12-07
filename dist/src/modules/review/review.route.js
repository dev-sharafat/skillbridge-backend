import express from "express";
import { UserRole } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/auth";
import RequestValidator from "../../middleware/request_Validetor";
import { ReviewController } from "./review.controller";
import { ReviewValidation } from "./review.validation";
const reviewRouter = express.Router();
reviewRouter.post("/", auth(UserRole.STUDENT), RequestValidator(ReviewValidation.create), ReviewController.createReview);
export default reviewRouter;
//# sourceMappingURL=review.route.js.map