import { Request } from "express";
import { BookingStatus } from "../../../generated/prisma/enums";
export declare const BookingService: {
    postBookingIntoDb: (req: Request) => Promise<{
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
        status: BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        tutorId: string;
        studentId: string;
        emailSent: boolean;
        slotId: string;
        meetingLink: string | null;
        scheduledDate: Date | null;
    }>;
    getAllBookingsIntoDb: (req: Request) => Promise<({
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
        status: BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        tutorId: string;
        studentId: string;
        emailSent: boolean;
        slotId: string;
        meetingLink: string | null;
        scheduledDate: Date | null;
    })[]>;
    getBookingByIdIntoDb: (req: Request) => Promise<{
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
        status: BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        tutorId: string;
        studentId: string;
        emailSent: boolean;
        slotId: string;
        meetingLink: string | null;
        scheduledDate: Date | null;
    }>;
    updateBookingStatusIntoDb: (req: Request) => Promise<({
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
        status: BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        tutorId: string;
        studentId: string;
        emailSent: boolean;
        slotId: string;
        meetingLink: string | null;
        scheduledDate: Date | null;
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