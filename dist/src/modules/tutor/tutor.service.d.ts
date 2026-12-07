import { Request } from "express";
import { UserStatus } from "../../../generated/prisma/enums";
export declare const TutorService: {
    upsertTutorProfileIntoDb: (req: Request) => Promise<{
        user: {
            status: UserStatus;
            email: string;
            id: string;
            name: string;
            image: string | null;
        };
        categoryRef: {
            id: string;
            name: string;
            slug: string;
            description: string | null;
        } | null;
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
    }>;
    getAllTutorsIntoDb: (req: Request) => Promise<({
        user: {
            status: UserStatus;
            email: string;
            id: string;
            name: string;
            image: string | null;
        };
        categoryRef: {
            id: string;
            name: string;
            slug: string;
            description: string | null;
        } | null;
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
    })[]>;
    getTutorByIdIntoDb: (req: Request) => Promise<{
        user: {
            status: UserStatus;
            email: string;
            id: string;
            name: string;
            image: string | null;
        };
        reviews: ({
            student: {
                id: string;
                name: string;
                image: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            studentId: string;
            tutorId: string;
            rating: number;
            comment: string | null;
            bookingId: string;
        })[];
        categoryRef: {
            id: string;
            name: string;
            slug: string;
            description: string | null;
        } | null;
        slots: {
            id: string;
            createdAt: Date;
            tutorId: string;
            startTime: Date;
            endTime: Date;
            isBooked: boolean;
            customMeetLink: string | null;
        }[];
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
    }>;
};
//# sourceMappingURL=tutor.service.d.ts.map