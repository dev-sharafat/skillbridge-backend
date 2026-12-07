import { Request } from "express";
export declare const StudentService: {
    updateStudentDataIntoDb: (req: Request) => Promise<{
        status: import("../../../generated/prisma/enums").UserStatus;
        role: import("../../../generated/prisma/enums").UserRole;
        email: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        image: string | null;
        emailVerified: boolean;
    }>;
    getStudentById: (studentId: string) => Promise<{
        status: import("../../../generated/prisma/enums").UserStatus;
        role: import("../../../generated/prisma/enums").UserRole;
        email: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        image: string | null;
        emailVerified: boolean;
    }[]>;
};
//# sourceMappingURL=student.service.d.ts.map