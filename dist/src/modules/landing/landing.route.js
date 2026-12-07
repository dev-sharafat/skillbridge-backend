import express from "express";
import { LandingController } from "./landing.controller";
const showcaseRoute = express.Router();
showcaseRoute.get("/featured-tutors", LandingController.getFeaturedTutors);
showcaseRoute.get("/top-rated-subjects", LandingController.getTopRatedSubjects);
showcaseRoute.get("/testimonials", LandingController.getTestimonials);
export default showcaseRoute;
//# sourceMappingURL=landing.route.js.map