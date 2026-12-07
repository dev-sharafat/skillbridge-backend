import express from "express"
import { UserRole } from "../../../generated/prisma/enums"
import { auth } from "../../middleware/auth"
import RequestValidator from "../../middleware/request_Validetor"
import { BookingController } from "./booking.controller"
import { BookingValidation } from "./booking.validation"

const bookingRoute = express.Router()

bookingRoute.post(
    "/",
    auth(UserRole.STUDENT),
    RequestValidator(BookingValidation.create),
    BookingController.postBooking
)

bookingRoute.get(
    "/",
    auth(UserRole.STUDENT, UserRole.TUTOR, UserRole.ADMIN),
    BookingController.getAllBookings
)

bookingRoute.patch(
    "/:id/status",
    auth(UserRole.STUDENT, UserRole.TUTOR),
    RequestValidator(BookingValidation.updateStatus),
    BookingController.updateBookingStatus
)

bookingRoute.get(
    "/:id",
    auth(UserRole.STUDENT, UserRole.TUTOR, UserRole.ADMIN),
    BookingController.getBookingById
)

export default bookingRoute
