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
    getTopRatedSubjectsIntoDb: () => Promise<{
        id: string;
        name: string;
        slug: string;
        description: string | null;
        tutorCount: number;
        averageRating: number;
    }[]>;
    getTestimonialsIntoDb: () => Promise<{
        rating: number;
        id: string;
        createdAt: Date;
        tutor: {
            user: {
                name: string;
                image: string | null;
            };
        };
        student: {
            name: string;
            image: string | null;
        };
        comment: string | null;
    }[]>;
};
//# sourceMappingURL=landing.service.d.ts.map