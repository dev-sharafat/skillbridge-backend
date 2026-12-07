import { Request } from "express";
export declare const AdminService: {
    getAllUsersIntoDb: () => Promise<{
        status: import("../../../generated/prisma/enums").UserStatus;
        role: import("../../../generated/prisma/enums").UserRole;
        email: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        image: string | null;
    }[]>;
    updateUserStatusIntoDb: (req: Request) => Promise<{
        status: import("../../../generated/prisma/enums").UserStatus;
        role: import("../../../generated/prisma/enums").UserRole;
        email: string;
        id: string;
        name: string;
    }>;
    getAllBookingsIntoDb: () => Promise<({
        slot: {
            id: string;
            createdAt: Date;
            tutorId: string;
            startTime: Date;
            endTime: Date;
            isBooked: boolean;
            customMeetLink: string | null;
        };
        student: {
            email: string;
            id: string;
            name: string;
            image: string | null;
        };
        tutor: {
            user: {
                email: string;
                id: string;
                name: string;
                image: string | null;
            };
        } & {
            id: string;
            userId: string;
            category: string | null;
            categoryId: string | null;
            bio: string | null;
            skills: string[];
            hourlyRate: number;
            ratingAverage: number;
            totalReviews: number;
            defaultMeetLink: string | null;
            availability: import("@prisma/client/runtime/client").JsonValue | null;
        };
        review: {
            id: string;
            createdAt: Date;
            studentId: string;
            tutorId: string;
            rating: number;
            comment: string | null;
            bookingId: string;
        } | null;
    } & {
        status: import("../../../generated/prisma/enums").BookingStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        meetingLink: string | null;
        emailSent: boolean;
        scheduledDate: Date | null;
        slotId: string;
        studentId: string;
        tutorId: string;
    })[]>;
};
//# sourceMappingURL=admin.service.d.ts.map