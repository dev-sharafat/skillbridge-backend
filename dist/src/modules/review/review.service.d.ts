import { Request } from "express";
export declare const ReviewService: {
    createReviewIntoDb: (req: Request) => Promise<{
        id: string;
        createdAt: Date;
        studentId: string;
        tutorId: string;
        rating: number;
        comment: string | null;
        bookingId: string;
    }>;
    getReviewsByTutorIntoDb: (req: Request) => Promise<({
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
    })[]>;
};
//# sourceMappingURL=review.service.d.ts.map