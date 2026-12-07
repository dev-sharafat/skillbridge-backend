import express from "express";
import { ReviewController } from "../review/review.controller";
import { TutorController } from "./tutor.controller";
const TutorPublicRoute = express.Router();
TutorPublicRoute.get("/", TutorController.getAllTutors);
TutorPublicRoute.get("/:id/reviews", ReviewController.getReviewsByTutor);
TutorPublicRoute.get("/:id", TutorController.getTutorById);
export default TutorPublicRoute;
//# sourceMappingURL=tutor.public.route.js.map