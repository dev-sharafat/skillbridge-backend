import { Request } from "express";
export declare const ReviewService: {
    createReviewIntoDb: (req: Request) => Promise<{
        rating: number;
        id: string;
        createdAt: Date;
        tutorId: string;
        studentId: string;
        bookingId: string;
        comment: string | null;
    }>;
    getReviewsByTutorIntoDb: (req: Request) => Promise<({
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
    })[]>;
};
//# sourceMappingURL=review.service.d.ts.map