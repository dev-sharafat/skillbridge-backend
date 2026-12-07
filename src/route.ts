import { Router } from "express";
<<<<<<< HEAD
import adminRoute from "./modules/admin/admin.route";
import bookingRoute from "./modules/booking/booking.route";
import categoryRoute from "./modules/category/category.route";
import showcaseRoute from "./modules/landing/landing.route";
import reviewRouter from "./modules/review/review.route";
import studentRouter from "./modules/student/student.route";
import TutorPublicRoute from "./modules/tutor/tutor.public.route";
import TutorRoute from "./modules/tutor/tutor.route";

const appRouter = Router()
const moduleRoute = [
    { path: "/categories", route: categoryRoute },
    { path: "/tutors", route: TutorPublicRoute },
    { path: "/tutor", route: TutorRoute },
    { path: "/bookings", route: bookingRoute },
    { path: "/student", route: studentRouter },
    { path: "/reviews", route: reviewRouter },
    { path: "/admin", route: adminRoute },
    { path: "/showcase", route: showcaseRoute },
=======
import bookingRoute from "./modules/booking/booking.route";
import categoryRoute from "./modules/category/category.route";
import reviewRouter from "./modules/review/review.route";
import studentRouter from "./modules/student/student.route";
import TutorRoute from "./modules/tutor/tutor.route";
const appRouter = Router()
const moduleRoute = [
    { path: "/category", route: categoryRoute },
    { path: "/tutor", route: TutorRoute },
    { path: "/booking", route: bookingRoute },
    { path: "/student", route: studentRouter },
    { path: "/review", route: reviewRouter }
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
]

moduleRoute.forEach(route => appRouter.use(route.path, route.route))


export default appRouter
<<<<<<< HEAD
=======

>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
