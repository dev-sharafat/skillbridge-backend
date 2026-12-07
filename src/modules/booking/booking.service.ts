import { Request } from "express"
import { BookingStatus, UserRole } from "../../../generated/prisma/enums"
import { AppError } from "../../error/AppError"
import {
    BookingEmailPayload,
    sendBookingCancellation,
    sendBookingCompletion,
    sendBookingConfirmation,
} from "../../lib/mailer"
import { prisma } from "../../lib/prisma"

const bookingInclude = {
    slot: true,
    student: { select: { id: true, name: true, email: true, image: true } },
    tutor: {
        include: {
            user: { select: { id: true, name: true, email: true, image: true } }
        }
    },
    review: true,
} as const

const findBookingWithRelations = (id: string) =>
    prisma.booking.findUnique({
        where: { id },
        include: bookingInclude,
    })

type BookingWithRelations = Awaited<ReturnType<typeof findBookingWithRelations>>

const buildEmailPayload = (booking: NonNullable<BookingWithRelations>): BookingEmailPayload => ({
    bookingId: booking.id,
    studentName: booking.student.name,
    studentEmail: booking.student.email,
    tutorName: booking.tutor.user.name,
    tutorEmail: booking.tutor.user.email,
    startTime: booking.slot.startTime,
    endTime: booking.slot.endTime,
    meetingLink: booking.meetingLink,
})

const postBookingIntoDb = async (req: Request) => {
    const userId = req.user?.id
    if (!userId) {
        throw new AppError("Unauthorized: User not found", 401)
    }

    const { slotId } = req.body

    const slot = await prisma.availabilitySlot.findUnique({
        where: { id: slotId },
        include: {
            tutor: {
                include: {
                    user: true
                }
            }
        }
    })

    if (!slot) {
        throw new AppError("The availability slot is not found!", 404)
    }
    if (slot.isBooked) {
        throw new AppError("This availability slot is already booked", 409)
    }

    const meetingLink = slot.customMeetLink ?? slot.tutor.defaultMeetLink ?? null
    if (!meetingLink) {
        throw new AppError("No Google Meet link is configured for this slot or tutor", 400)
    }

    let booking: NonNullable<BookingWithRelations>
    try {
        booking = await prisma.$transaction(async (tx) => {
            const claim = await tx.availabilitySlot.updateMany({
                where: { id: slotId, isBooked: false },
                data: { isBooked: true },
            })
            if (claim.count === 0) {
                throw new AppError("This availability slot is already booked", 409)
            }

            return await tx.booking.create({
                data: {
                    slotId,
                    studentId: userId,
                    tutorId: slot.tutorId,
                    meetingLink,
                    status: BookingStatus.CONFIRMED,
                    scheduledDate: slot.startTime,
                },
                include: bookingInclude,
            })
        })
    } catch (error) {
        if (error instanceof AppError) {
            throw error
        }
        if (typeof error === "object" && error !== null && (error as { code?: string }).code === "P2002") {
            throw new AppError("This availability slot is already booked", 409)
        }
        throw error
    }

    const emailSent = await sendBookingConfirmation(buildEmailPayload(booking))
    if (emailSent) {
        const updated = await prisma.booking.update({
            where: { id: booking.id },
            data: { emailSent: true },
            include: bookingInclude,
        })
        return updated
    }

    return booking
}

const getAllBookingsIntoDb = async (req: Request) => {
    const user = req.user
    if (!user) {
        throw new AppError("Unauthorized: User not found", 401)
    }

    const where: Record<string, unknown> = {}
    if (user.role === UserRole.STUDENT) {
        where.studentId = user.id
    } else if (user.role === UserRole.TUTOR) {
        where.tutor = { userId: user.id }
    }

    return await prisma.booking.findMany({
        where,
        include: bookingInclude,
        orderBy: { createdAt: "desc" },
    })
}

const getBookingByIdIntoDb = async (req: Request) => {
    const user = req.user
    if (!user) {
        throw new AppError("Unauthorized: User not found", 401)
    }

    const booking = await findBookingWithRelations(req.params.id as string)
    if (!booking) {
        throw new AppError("Booking not found", 404)
    }

    const isAdmin = user.role === UserRole.ADMIN
    const isStudent = booking.studentId === user.id
    const isTutor = booking.tutor.userId === user.id

    if (!isAdmin && !isStudent && !isTutor) {
        throw new AppError("Forbidden! You cannot access this booking", 403)
    }

    return booking
}

const updateBookingStatusIntoDb = async (req: Request) => {
    const user = req.user
    if (!user) {
        throw new AppError("Unauthorized: User not found", 401)
    }

    const { id } = req.params
    const { status } = req.body as { status: "COMPLETED" | "CANCELLED" }

    const booking = await findBookingWithRelations(id as string)
    if (!booking) {
        throw new AppError("Booking not found", 404)
    }

    const isStudent = booking.studentId === user.id
    const isTutor = booking.tutor.userId === user.id

    if (status === BookingStatus.COMPLETED) {
        if (!isTutor) {
            throw new AppError("Forbidden! Only the tutor can complete a booking", 403)
        }
        if (booking.status !== BookingStatus.CONFIRMED) {
            throw new AppError("Only a confirmed booking can be completed", 409)
        }
    } else {
        if (!isStudent && !isTutor) {
            throw new AppError("Forbidden! Only the student or tutor can cancel a booking", 403)
        }
        if (booking.status !== BookingStatus.CONFIRMED) {
            throw new AppError("Only a confirmed booking can be cancelled", 409)
        }
    }

    await prisma.$transaction(async (tx) => {
        await tx.booking.update({
            where: { id: id as string },
            data: { status },
        })
        if (status === BookingStatus.CANCELLED) {
            await tx.availabilitySlot.update({
                where: { id: booking.slotId },
                data: { isBooked: false },
            })
        }
    })

    const payload = buildEmailPayload(booking)
    if (status === BookingStatus.CANCELLED) {
        await sendBookingCancellation(payload)
    } else {
        await sendBookingCompletion(payload)
    }

    return await findBookingWithRelations(id as string)
}

const getStudentDashboardIntoDb = async (req: Request) => {
    const user = req.user
    if (!user) {
        throw new AppError("Unauthorized: User not found", 401)
    }
    if (user.role !== UserRole.STUDENT) {
        throw new AppError("Forbidden! Only students have a student dashboard", 403)
    }

    const now = new Date()

    const [upcoming, completed, cancelled, nextSession] = await Promise.all([
        prisma.booking.count({
            where: {
                studentId: user.id,
                status: BookingStatus.CONFIRMED,
                slot: { startTime: { gte: now } },
            }
        }),
        prisma.booking.count({
            where: { studentId: user.id, status: BookingStatus.COMPLETED }
        }),
        prisma.booking.count({
            where: { studentId: user.id, status: BookingStatus.CANCELLED }
        }),
        prisma.booking.findFirst({
            where: {
                studentId: user.id,
                status: BookingStatus.CONFIRMED,
                slot: { startTime: { gte: now } },
            },
            orderBy: { slot: { startTime: "asc" } },
            include: {
                slot: true,
                tutor: {
                    include: {
                        user: { select: { id: true, name: true, image: true } }
                    }
                }
            }
        }),
    ])

    return {
        counts: { upcoming, completed, cancelled },
        nextSession: nextSession
            ? {
                id: nextSession.id,
                startTime: nextSession.slot.startTime,
                endTime: nextSession.slot.endTime,
                meetingLink: nextSession.meetingLink,
                tutor: nextSession.tutor.user,
            }
            : null,
    }
}

export const BookingService = {
    postBookingIntoDb,
    getAllBookingsIntoDb,
    getBookingByIdIntoDb,
    updateBookingStatusIntoDb,
    getStudentDashboardIntoDb,
}
