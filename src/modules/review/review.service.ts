import { Request } from "express";
import { AppError } from "../../error/AppError";
import { BookingStatus } from "../../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";

const createReviewIntoDb = async (req: Request) => {
    const userId = req.user?.id
    if (!userId) {
        throw new AppError("Unauthorized: User not found", 401)
    }

    const { bookingId, rating, comment } = req.body

    const booking = await prisma.booking.findUnique({
        where: { id: bookingId },
        include: {
            review: true,
            tutor: { select: { id: true } }
        }
    })

    if (!booking) {
        throw new AppError("The booking is not found!", 404)
    }
    if (booking.studentId !== userId) {
        throw new AppError("Forbidden! You can only review your own bookings", 403)
    }
    if (booking.status !== BookingStatus.COMPLETED) {
        throw new AppError("You can only review a completed booking", 400)
    }
    if (booking.review) {
        throw new AppError("This booking already has a review", 409)
    }

    const tutorId = booking.tutorId

    const review = await prisma.$transaction(async (tx) => {
        const created = await tx.review.create({
            data: {
                bookingId,
                studentId: userId,
                tutorId,
                rating,
                comment: comment ?? null,
            }
        })

        const aggregate = await tx.review.aggregate({
            where: { tutorId },
            _avg: { rating: true },
            _count: { _all: true },
        })

        await tx.tutorProfile.update({
            where: { id: tutorId },
            data: {
                ratingAverage: aggregate._avg.rating ?? 0,
                totalReviews: aggregate._count._all,
            }
        })

        return created
    })

    return review
}

const getReviewsByTutorIntoDb = async (req: Request) => {
    const id = req.params.id as string

    const tutor = await prisma.tutorProfile.findUnique({
        where: { id },
        select: { id: true }
    })

    if (!tutor) {
        throw new AppError("Tutor profile not found", 404)
    }

    return await prisma.review.findMany({
        where: { tutorId: id },
        orderBy: { createdAt: "desc" },
        include: {
            student: { select: { id: true, name: true, image: true } }
        }
    })
}

export const ReviewService = {
    createReviewIntoDb,
    getReviewsByTutorIntoDb,
}
