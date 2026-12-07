import { Request } from "express";
export declare const AvailabilityService: {
    getAvailabilityIntoDb: (req: Request) => Promise<{
        id: string;
        createdAt: Date;
        tutorId: string;
        startTime: Date;
        endTime: Date;
        isBooked: boolean;
        customMeetLink: string | null;
    }[]>;
    createAvailabilityIntoDb: (req: Request) => Promise<{
        id: string;
        createdAt: Date;
        tutorId: string;
        startTime: Date;
        endTime: Date;
        isBooked: boolean;
        customMeetLink: string | null;
    }>;
    updateAvailabilityIntoDb: (req: Request) => Promise<{
        id: string;
        createdAt: Date;
        tutorId: string;
        startTime: Date;
        endTime: Date;
        isBooked: boolean;
        customMeetLink: string | null;
    }>;
    deleteAvailabilityIntoDb: (req: Request) => Promise<{
        id: string;
        createdAt: Date;
        tutorId: string;
        startTime: Date;
        endTime: Date;
        isBooked: boolean;
        customMeetLink: string | null;
    }>;
};
//# sourceMappingURL=availability.service.d.ts.map