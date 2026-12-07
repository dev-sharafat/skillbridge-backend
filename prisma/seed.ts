import "dotenv/config"
import { prisma } from "../src/lib/prisma"

const slugify = (value: string) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")

const defaultCategories = [
    { name: "Mathematics", description: "Algebra, calculus, geometry, and statistics" },
    { name: "Languages", description: "English, Spanish, French, and more" },
    { name: "Computer Science", description: "Programming, algorithms, and software engineering" },
    { name: "Science", description: "Physics, chemistry, and biology" },
]
 const seedAdmin = async () => {
    const email = process.env.ADMIN_EMAIL ?? "admin@skillbridge.local"
    const password = process.env.ADMIN_PASSWORD ?? "ChangeMe123!"
    const name = process.env.ADMIN_NAME ?? "SkillBridge Admin"

    const existing = await prisma.user.findUnique({ where: { email } })

    if (existing) {
        await prisma.user.update({
            where: { id: existing.id },
            data: { role: "ADMIN", status: "ACTIVE" },
        })
        console.log(`Admin account already exists: ${email}`)
        return
    }

    const { auth } = await import("../src/lib/auth")
    await auth.api.signUpEmail({
        body: {
            email,
            password,
            name,
            role: "ADMIN",
        } as never,
    })

    await prisma.user.update({
        where: { email },
        data: { role: "ADMIN", status: "ACTIVE" },
    })
    console.log(`Admin account created: ${email}`)
}

 const seedCategories = async () => {
    for (const category of defaultCategories) {
        await prisma.category.upsert({
            where: { name: category.name },
            update: { description: category.description },
            create: {
                name: category.name,
                slug: slugify(category.name),
                description: category.description,
            },
        })
    }
    console.log(`Seeded ${defaultCategories.length} categories`)
}

// const main = async () => {
    
// }

// main()
//     .then(async () => {
//         await prisma.$disconnect()
//         process.exit(0)
//     })
//     .catch(async (error) => {
//         console.error(error)
//         await prisma.$disconnect()
//         process.exit(1)
//     })
