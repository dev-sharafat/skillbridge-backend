import { Request } from "express"
import { AppError } from "../../error/AppError"
import { UserStatus } from "../../../generated/prisma/enums"
import { prisma } from "../../lib/prisma"

const userSelect = {
    id: true,
    name: true,
    email: true,
    image: true,
    status: true,
} as const

const upsertTutorProfileIntoDb = async (req: Request) => {
    const userId = req.user?.id

    if (!userId) {
        throw new AppError("Unauthorized: User not found in request", 401)
    }

    const {
        bio,
        skills,
        hourlyRate,
        categoryId,
        defaultMeetLink,
    } = req.body

    const userExists = await prisma.user.findUnique({
        where: { id: userId }
    })

    if (!userExists) {
        throw new AppError("User does not exist in database", 404)
    }

    if (categoryId !== undefined) {
        const category = await prisma.category.findUnique({
            where: { id: categoryId }
        })
        if (!category) {
            throw new AppError("Category does not exist", 400)
        }
    }

    const existingTutor = await prisma.tutorProfile.findUnique({
        where: { userId }
    })

    if (!existingTutor) {
        if (categoryId === undefined) {
            throw new AppError("categoryId is required to create a tutor profile", 400)
        }
        if (hourlyRate === undefined) {
            throw new AppError("hourlyRate is required to create a tutor profile", 400)
        }

        return await prisma.tutorProfile.create({
            data: {
                userId,
                bio: bio ?? null,
                skills: skills ?? [],
                hourlyRate,
                categoryId,
                defaultMeetLink: defaultMeetLink ?? null,
            },
            include: {
                user: { select: userSelect },
                categoryRef: true,
            }
        })
    }

    const updateData: Record<string, unknown> = {}

    if (bio !== undefined) updateData.bio = bio
    if (skills !== undefined) updateData.skills = skills
    if (hourlyRate !== undefined) updateData.hourlyRate = hourlyRate
    if (categoryId !== undefined) updateData.categoryId = categoryId
    if (defaultMeetLink !== undefined) updateData.defaultMeetLink = defaultMeetLink

    return await prisma.tutorProfile.update({
        where: { userId },
        data: updateData,
        include: {
            user: { select: userSelect },
            categoryRef: true,
        }
    })
}

const getAllTutorsIntoDb = async (req: Request) => {
    const { search } = req.query
    const category = (req.query.category ?? req.query.categoryId) as string | undefined
    const maxRateRaw = (req.query.maxRate ?? req.query.pricePerHour) as string | undefined
    const minRatingRaw = (req.query.minRating ?? req.query.rating) as string | undefined
    const searchTerm = (search as string | undefined)?.trim()

    const where: Record<string, any> = {
        user: { status: UserStatus.ACTIVE }
    }

    if (searchTerm) {
        where.OR = [
            { user: { name: { contains: searchTerm, mode: "insensitive" } } },
            { categoryRef: { name: { contains: searchTerm, mode: "insensitive" } } },
        ]
    }

    if (category) {
        where.categoryRef = {
            OR: [
                { id: category },
                { slug: category },
                { name: { equals: category, mode: "insensitive" } },
            ]
        }
    }

    if (maxRateRaw !== undefined && maxRateRaw !== "") {
        const maxRate = Number(maxRateRaw)
        if (Number.isNaN(maxRate)) {
            throw new AppError("maxRate must be a number", 400)
        }
        where.hourlyRate = { lte: maxRate }
    }

    if (minRatingRaw !== undefined && minRatingRaw !== "") {
        const minRating = Number(minRatingRaw)
        if (Number.isNaN(minRating)) {
            throw new AppError("minRating must be a number", 400)
        }
        where.ratingAverage = { gte: minRating }
    }

    return await prisma.tutorProfile.findMany({
        where,
        include: {
            user: { select: userSelect },
            categoryRef: true,
        },
        orderBy: { ratingAverage: "desc" }
    })
}

const getTutorByIdIntoDb = async (req: Request) => {
    const id = req.params.id as string

    const tutor = await prisma.tutorProfile.findFirst({
        where: {
            id,
            user: { status: UserStatus.ACTIVE }
        },
        include: {
            user: { select: userSelect },
            categoryRef: true,
            reviews: {
                orderBy: { createdAt: "desc" },
                include: {
                    student: { select: { id: true, name: true, image: true } }
                }
            },
            slots: {
                where: {
                    isBooked: false,
                    startTime: { gte: new Date() }
                },
                orderBy: { startTime: "asc" }
            }
        }
    })

    if (!tutor) {
        throw new AppError("Tutor profile not found", 404)
    }

    return tutor
}

export const TutorService = {
    upsertTutorProfileIntoDb,
    getAllTutorsIntoDb,
    getTutorByIdIntoDb,
}
