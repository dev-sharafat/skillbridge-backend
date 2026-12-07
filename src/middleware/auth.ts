import { NextFunction, Request, Response } from "express";
import { UserRole, UserStatus } from "../../generated/prisma/enums";
import { auth as betterAuth } from "../lib/auth";


declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string,
                name: string,
                email: string,
                role: string,
                status: string
            }
        }
    }
}
export const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const session = await betterAuth.api.getSession({
            headers: req.headers as any
        })
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Your are not authenticate!",
            })
        }
        const role = session.user.role as string
        const status = (session.user as { status?: string }).status ?? UserStatus.ACTIVE
        req.user = {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email,
            role,
            status,
        }
        if (status !== UserStatus.ACTIVE) {
            return res.status(403).json({
                success: false,
                message: "Forbidden! Your account is not active!"
            })
        }
        if (roles.length && !roles.includes(role as UserRole)) {
            return res.status(403).json({
                success: false,
                message: "Forbidden! You don't have permission to access this resources!"
            })
        }       
        next()
    }
}
