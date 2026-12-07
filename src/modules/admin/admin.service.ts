import { Request } from "express"
import { AppError } from "../../error/AppError"
import { prisma } from "../../lib/prisma"

const getAllUsersIntoDb = async () => {
    return await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,
            status: true,
            createdAt: true,
            updatedAt: true,
        },
        orderBy: { createdAt: "desc" },
    })
}

const updateUserStatusIntoDb = async (req: Request) => {
    const id = req.params.id as string
    const { status } = req.body

    const user = await prisma.user.findUnique({ where: { id } })
    if (!user) {
        throw new AppError("User not found", 404)
    }

    return await prisma.user.update({
        where: { id },
        data: { status },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            status: true,
        }
    })
}

const getAllBookingsIntoDb = async () => {
    return await prisma.booking.findMany({
        include: {
            slot: true,
            student: { select: { id: true, name: true, email: true, image: true } },
            tutor: {
                include: {
                    user: { select: { id: true, name: true, email: true, image: true } }
                }
            },
            review: true,
        },
        orderBy: { createdAt: "desc" },
    })
}

export const AdminService = {
    getAllUsersIntoDb,
    updateUserStatusIntoDb,
    getAllBookingsIntoDb,
}
