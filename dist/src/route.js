import { Router } from "express";
import adminRoute from "./modules/admin/admin.route";
import bookingRoute from "./modules/booking/booking.route";
import categoryRoute from "./modules/category/category.route";
import showcaseRoute from "./modules/landing/landing.route";
import reviewRouter from "./modules/review/review.route";
import studentRouter from "./modules/student/student.route";
import TutorPublicRoute from "./modules/tutor/tutor.public.route";
import TutorRoute from "./modules/tutor/tutor.route";
const appRouter = Router();
const moduleRoute = [
    { path: "/categories", route: categoryRoute },
    { path: "/tutors", route: TutorPublicRoute },
    { path: "/tutor", route: TutorRoute },
    { path: "/bookings", route: bookingRoute },
    { path: "/student", route: studentRouter },
    { path: "/reviews", route: reviewRouter },
    { path: "/admin", route: adminRoute },
    { path: "/showcase", route: showcaseRoute },
];
moduleRoute.forEach(route => appRouter.use(route.path, route.route));
export default appRouter;
//# sourceMappingURL=route.js.map