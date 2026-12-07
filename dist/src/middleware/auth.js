import { UserStatus } from "../../generated/prisma/enums";
import { auth as betterAuth } from "../lib/auth";
export const auth = (...roles) => {
    return async (req, res, next) => {
        const session = await betterAuth.api.getSession({
            headers: req.headers
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Your are not authenticate!",
            });
        }
        const role = session.user.role;
        const status = session.user.status ?? UserStatus.ACTIVE;
        req.user = {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email,
            role,
            status,
        };
        if (status !== UserStatus.ACTIVE) {
            return res.status(403).json({
                success: false,
                message: "Forbidden! Your account is not active!"
            });
        }
        if (roles.length && !roles.includes(role)) {
            return res.status(403).json({
                success: false,
                message: "Forbidden! You don't have permission to access this resources!"
            });
        }
        next();
    };
};
//# sourceMappingURL=auth.js.map