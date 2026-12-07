import { Request } from "express"
import { AppError } from "../../error/AppError"
import { prisma } from "../../lib/prisma"

<<<<<<< HEAD
const slugify = (value: string) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")

const createNewCategoryIntoDb = async (req: Request) => {
    const { name, description } = req.body
    const slug = (req.body.slug as string | undefined)?.trim() || slugify(name)

    if (!slug) {
        throw new AppError("Category slug could not be generated", 400)
    }

    const isCategoryExists = await prisma.category.findFirst({
        where: { name }
=======
const createNewCategoryIntoDb = async (req: Request) => {
    const isCategoryExists = await prisma.category.findFirst({
        where: {
            name: req?.body?.name
        }
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
    })
    if (isCategoryExists) {
        throw new AppError("Category name is already exist..", 400)
    }
<<<<<<< HEAD

    const isSlugExists = await prisma.category.findUnique({
        where: { slug }
    })
    if (isSlugExists) {
        throw new AppError("Category slug is already exist..", 409)
    }

    const result = await prisma.category.create({
        data: {
            name,
            slug,
            description: description ?? null,
=======
    const result = await prisma.category.create({
        data: {
            name: req.body.name
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
        }
    })
    return result
}
<<<<<<< HEAD

const updateCategoryIntoDb = async (req: Request) => {
    const id = req?.params?.id as string
    const isCategoryExists = await prisma.category.findFirst({
        where: { id }
    })
    if (!isCategoryExists) {
        throw new AppError("Category is not exist..", 404)
    }

    const data: Record<string, unknown> = {}
    if (req.body.name !== undefined) {
        const nameOwner = await prisma.category.findUnique({ where: { name: req.body.name } })
        if (nameOwner && nameOwner.id !== id) {
            throw new AppError("Category name is already exist..", 409)
        }
        data.name = req.body.name
    }
    if (req.body.description !== undefined) data.description = req.body.description
    if (req.body.slug !== undefined) {
        const slug = (req.body.slug as string).trim() || slugify(req.body.name ?? isCategoryExists.name)
        const slugOwner = await prisma.category.findUnique({ where: { slug } })
        if (slugOwner && slugOwner.id !== id) {
            throw new AppError("Category slug is already exist..", 409)
        }
        data.slug = slug
    }

    const result = await prisma.category.update({
        where: { id },
        data,
=======
const updateCategoryIntoDb = async (req: Request) => {
    const id = req?.params?.id as string
    const isCategoryExists = await prisma.category.findFirst({
        where: {
            id: id
        }
    })
    if (!isCategoryExists) {
        throw new AppError("Category  is not exist..", 400)
    }
    const result = await prisma.category.update({
        where: {
            id: id
        },
        data: {
            name: req?.body?.name
        }
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
    })
    return result
}

<<<<<<< HEAD
const deleteCategoryIntoDb = async (req: Request) => {
    const id = req?.params?.id as string
    const isCategoryExists = await prisma.category.findUnique({
        where: { id }
    })
    if (!isCategoryExists) {
        throw new AppError("Category is not exist..", 404)
    }

    const tutorCount = await prisma.tutorProfile.count({
        where: { categoryId: id }
    })
    if (tutorCount > 0) {
        throw new AppError("Category is in use by a tutor and cannot be deleted", 409)
    }

    return await prisma.category.delete({ where: { id } })
}

const getAllCategoryIntoDb = async () => {
    return await prisma.category.findMany({
        select: { id: true, name: true, slug: true, description: true, createdAt: true, updatedAt: true }
    })
}

const getCategoryByIdIntoDb = async (categoryId: string) => {
    const result = await prisma.category.findUnique({
        where: { id: categoryId }
    })
    if (!result) {
        throw new AppError("Category not found", 404)
    }
    return result
=======

const getAllCategoryIntoDb = async () => {
    return await prisma.category.findMany()

}
const getCategoryByIdIntoDb = async (categoryId: string) => {
    return await prisma.category.findFirst({
        where: {
            id: categoryId
        }
    })

>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
}

export const CategoryServices = {
    createNewCategoryIntoDb,
    getAllCategoryIntoDb,
    getCategoryByIdIntoDb,
<<<<<<< HEAD
    updateCategoryIntoDb,
    deleteCategoryIntoDb,
}
=======
    updateCategoryIntoDb
}
>>>>>>> 3e0a3666c981eee4b48e7f4196577be6aea13975
