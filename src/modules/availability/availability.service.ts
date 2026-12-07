import { Request } from "express"
import { AppError } from "../../error/AppError"
import { prisma } from "../../lib/prisma"

const getOwnTutorProfile = async (userId?: string) => {
    if (!userId) {
        throw new AppError("Unauthorized: User not found", 401)
    }
    const tutor = await prisma.tutorProfile.findUnique({ where: { userId } })
    if (!tutor) {
        throw new AppError("Tutor profile not found. Create a profile first.", 404)
    }
    return tutor
}

const parseTime = (value: string, field: string) => {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) {
        throw new AppError(`${field} must be a valid date`, 400)
    }
    return date
}

const assertValidRange = (startTime: Date, endTime: Date) => {
    if (endTime <= startTime) {
        throw new AppError("endTime must be after startTime", 400)
    }
}

const getAvailabilityIntoDb = async (req: Request) => {
    const tutor = await getOwnTutorProfile(req.user?.id)
    return await prisma.availabilitySlot.findMany({
        where: { tutorId: tutor.id },
        orderBy: { startTime: "asc" }
    })
}

const createAvailabilityIntoDb = async (req: Request) => {
    const tutor = await getOwnTutorProfile(req.user?.id)
    const { startTime, endTime, customMeetLink } = req.body

    const start = parseTime(startTime, "startTime")
    const end = parseTime(endTime, "endTime")
    assertValidRange(start, end)

    return await prisma.availabilitySlot.create({
        data: {
            tutorId: tutor.id,
            startTime: start,
            endTime: end,
            customMeetLink: customMeetLink ?? null,
        }
    })
}

const updateAvailabilityIntoDb = async (req: Request) => {
    const tutor = await getOwnTutorProfile(req.user?.id)
    const id = req.params.id as string

    const slot = await prisma.availabilitySlot.findUnique({ where: { id } })
    if (!slot) {
        throw new AppError("Availability slot not found", 404)
    }
    if (slot.tutorId !== tutor.id) {
        throw new AppError("Forbidden! You do not own this availability slot", 403)
    }
    if (slot.isBooked) {
        throw new AppError("A booked slot cannot be edited", 409)
    }

    const start = req.body.startTime ? parseTime(req.body.startTime, "startTime") : slot.startTime
    const end = req.body.endTime ? parseTime(req.body.endTime, "endTime") : slot.endTime
    assertValidRange(start, end)

    const data: Record<string, unknown> = { startTime: start, endTime: end }
    if (req.body.customMeetLink !== undefined) {
        data.customMeetLink = req.body.customMeetLink
    }

    return await prisma.availabilitySlot.update({
        where: { id },
        data,
    })
}

const deleteAvailabilityIntoDb = async (req: Request) => {
    const tutor = await getOwnTutorProfile(req.user?.id)
    const id = req.params.id as string

    const slot = await prisma.availabilitySlot.findUnique({ where: { id } })
    if (!slot) {
        throw new AppError("Availability slot not found", 404)
    }
    if (slot.tutorId !== tutor.id) {
        throw new AppError("Forbidden! You do not own this availability slot", 403)
    }
    if (slot.isBooked) {
        throw new AppError("A booked slot cannot be deleted", 409)
    }

    return await prisma.availabilitySlot.delete({ where: { id } })
}

export const AvailabilityService = {
    getAvailabilityIntoDb,
    createAvailabilityIntoDb,
    updateAvailabilityIntoDb,
    deleteAvailabilityIntoDb,
}
