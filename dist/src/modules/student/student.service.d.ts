import { Request } from "express";
export declare const StudentService: {
    updateStudentDataIntoDb: (req: Request) => Promise<{
        email: string;
        id: string;
        name: string;
        role: import("../../../generated/prisma/enums").UserRole;
        status: import("../../../generated/prisma/enums").UserStatus;
        emailVerified: boolean;
        createdAt: Date;
        updatedAt: Date;
        image: string | null;
    }>;
    getStudentById: (studentId: string) => Promise<{
        email: string;
        id: string;
        name: string;
        role: import("../../../generated/prisma/enums").UserRole;
        status: import("../../../generated/prisma/enums").UserStatus;
        emailVerified: boolean;
        createdAt: Date;
        updatedAt: Date;
        image: string | null;
    }[]>;
};
//# sourceMappingURL=student.service.d.ts.map