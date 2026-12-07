import { Request, Response } from "express";
import { BookingService } from "./booking.service";

const postBooking = async (req: Request, res: Response) => {
    const result = await BookingService.postBookingIntoDb(req)
    res.status(201).json({ success: true, message: "Your Booking is successfully created...", data: result })
}

const getAllBookings = async (req: Request, res: Response) => {
    const result = await BookingService.getAllBookingsIntoDb(req)
    res.status(200).json({ success: true, message: "Bookings are fetched...", data: result })
}

const getBookingById = async (req: Request, res: Response) => {
    const result = await BookingService.getBookingByIdIntoDb(req)
    res.status(200).json({ success: true, message: "Booking is fetched...", data: result })
}

const updateBookingStatus = async (req: Request, res: Response) => {
    const result = await BookingService.updateBookingStatusIntoDb(req)
    res.status(200).json({ success: true, message: "Booking status is updated...", data: result })
}

const getStudentDashboard = async (req: Request, res: Response) => {
    const result = await BookingService.getStudentDashboardIntoDb(req)
    res.status(200).json({ success: true, message: "Student dashboard is fetched...", data: result })
}

export const BookingController = {
    postBooking,
    getAllBookings,
    getBookingById,
    updateBookingStatus,
    getStudentDashboard,
}
