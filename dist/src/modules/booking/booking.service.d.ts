import { Request } from "express";
import { BookingStatus } from "../../../generated/prisma/enums";
export declare const BookingService: {
    postBookingIntoDb: (req: Request) => Promise<{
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
        status: BookingStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        meetingLink: string | null;
        emailSent: boolean;
        scheduledDate: Date | null;
        slotId: string;
        studentId: string;
        tutorId: string;
    }>;
    getAllBookingsIntoDb: (req: Request) => Promise<({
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
        status: BookingStatus;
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
    getBookingByIdIntoDb: (req: Request) => Promise<{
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
        status: BookingStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        meetingLink: string | null;
        emailSent: boolean;
        scheduledDate: Date | null;
        slotId: string;
        studentId: string;
        tutorId: string;
    }>;
    updateBookingStatusIntoDb: (req: Request) => Promise<({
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
        status: BookingStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        meetingLink: string | null;
        emailSent: boolean;
        scheduledDate: Date | null;
        slotId: string;
        studentId: string;
        tutorId: string;
    }) | null>;
    getStudentDashboardIntoDb: (req: Request) => Promise<{
        counts: {
            upcoming: number;
            completed: number;
            cancelled: number;
        };
        nextSession: {
            id: string;
            startTime: Date;
            endTime: Date;
            meetingLink: string | null;
            tutor: {
                id: string;
                name: string;
                image: string | null;
            };
        } | null;
    }>;
};
//# sourceMappingURL=booking.service.d.ts.map