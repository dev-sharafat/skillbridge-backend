import { Request } from "express";
export declare const AdminService: {
    getAllUsersIntoDb: () => Promise<{
        email: string;
        id: string;
        name: string;
        role: import("../../../generated/prisma/enums").UserRole;
        status: import("../../../generated/prisma/enums").UserStatus;
        createdAt: Date;
        updatedAt: Date;
        image: string | null;
    }[]>;
    updateUserStatusIntoDb: (req: Request) => Promise<{
        email: string;
        id: string;
        name: string;
        role: import("../../../generated/prisma/enums").UserRole;
        status: import("../../../generated/prisma/enums").UserStatus;
    }>;
    getAllBookingsIntoDb: () => Promise<({
        tutor: {
            user: {
                email: string;
                id: string;
                name: string;
                image: string | null;
            };
        } & {
            id: string;
            skills: string[];
            hourlyRate: number;
            ratingAverage: number;
            totalReviews: number;
            userId: string;
            category: string | null;
            categoryId: string | null;
            bio: string | null;
            defaultMeetLink: string | null;
            availability: import("@prisma/client/runtime/client").JsonValue | null;
        };
        slot: {
            id: string;
            createdAt: Date;
            startTime: Date;
            endTime: Date;
            isBooked: boolean;
            tutorId: string;
            customMeetLink: string | null;
        };
        student: {
            email: string;
            id: string;
            name: string;
            image: string | null;
        };
        review: {
            rating: number;
            id: string;
            createdAt: Date;
            tutorId: string;
            studentId: string;
            bookingId: string;
            comment: string | null;
        } | null;
    } & {
        id: string;
        status: import("../../../generated/prisma/enums").BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        tutorId: string;
        studentId: string;
        emailSent: boolean;
        slotId: string;
        meetingLink: string | null;
        scheduledDate: Date | null;
    })[]>;
};
//# sourceMappingURL=admin.service.d.ts.map