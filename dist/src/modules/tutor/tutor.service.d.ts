import { Request } from "express";
import { UserStatus } from "../../../generated/prisma/enums";
export declare const TutorService: {
    upsertTutorProfileIntoDb: (req: Request) => Promise<{
        user: {
            email: string;
            id: string;
            name: string;
            status: UserStatus;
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
    }>;
    getAllTutorsIntoDb: (req: Request) => Promise<({
        user: {
            email: string;
            id: string;
            name: string;
            status: UserStatus;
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
    })[]>;
    getTutorByIdIntoDb: (req: Request) => Promise<{
        user: {
            email: string;
            id: string;
            name: string;
            status: UserStatus;
            image: string | null;
        };
        reviews: ({
            student: {
                id: string;
                name: string;
                image: string | null;
            };
        } & {
            rating: number;
            id: string;
            createdAt: Date;
            tutorId: string;
            studentId: string;
            bookingId: string;
            comment: string | null;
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
            startTime: Date;
            endTime: Date;
            isBooked: boolean;
            tutorId: string;
            customMeetLink: string | null;
        }[];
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
    }>;
};
//# sourceMappingURL=tutor.service.d.ts.map