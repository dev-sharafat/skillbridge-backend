import { UserStatus } from "../../../generated/prisma/enums"
import { prisma } from "../../lib/prisma"

const getFeaturedTutorsIntoDb = async () => {
    return await prisma.tutorProfile.findMany({
        where: { user: { status: UserStatus.ACTIVE } },
        orderBy: { ratingAverage: "desc" },
        take: 8,
        include: {
            user: { select: { id: true, name: true, image: true } },
            categoryRef: true,
        }
    })
}

const getTopRatedSubjectsIntoDb = async () => {
    const categories = await prisma.category.findMany({
        include: {
            tutors: { select: { ratingAverage: true } }
        }
    })

    return categories
        .map((category) => {
            const tutorCount = category.tutors.length
            const averageRating = tutorCount
                ? category.tutors.reduce((sum, tutor) => sum + tutor.ratingAverage, 0) / tutorCount
                : 0

            return {
                id: category.id,
                name: category.name,
                slug: category.slug,
                description: category.description,
                tutorCount,
                averageRating,
            }
        })
        .sort((a, b) => b.averageRating - a.averageRating)
}

const getTestimonialsIntoDb = async () => {
    return await prisma.review.findMany({
        where: { rating: { gte: 4 } },
        orderBy: { createdAt: "desc" },
        take: 10,
        select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            student: { select: { name: true, image: true } },
            tutor: {
                select: {
                    user: { select: { name: true, image: true } }
                }
            }
        }
    })
}

export const LandingService = {
    getFeaturedTutorsIntoDb,
    getTopRatedSubjectsIntoDb,
    getTestimonialsIntoDb,
}
