import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { configs } from "../config/config";
// If your Prisma file is located elsewhere, you can change the path
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "", ...etc
    }),
    trustedOrigins: [configs.app_url],
    user: {
        additionalFields: {
            status: {
                type: "string",
                defaultValue: "ACTIVE",
                required: false
            },
            role: {
                type: "string",
                required: true
            }
        }
    },
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: false
    },
    // socialProviders: {
    //     github: {
    //         clientId: process.env.GITHUB_CLIENT_ID as string,
    //         clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    //     },
    // },
});
//# sourceMappingURL=auth.js.map