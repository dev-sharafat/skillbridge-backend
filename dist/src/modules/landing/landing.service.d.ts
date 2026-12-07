export declare const LandingService: {
    getFeaturedTutorsIntoDb: () => Promise<({
        user: {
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
    getTopRatedSubjectsIntoDb: () => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
        tutorCount: number;
        averageRating: number;
    }[]>;
    getTestimonialsIntoDb: () => Promise<{
        id: string;
        createdAt: Date;
        student: {
            name: string;
            image: string | null;
        };
        tutor: {
            user: {
                name: string;
                image: string | null;
            };
        };
        rating: number;
        comment: string | null;
    }[]>;
};
//# sourceMappingURL=landing.service.d.ts.map