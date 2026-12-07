export type BookingEmailPayload = {
    bookingId: string;
    studentName: string;
    studentEmail: string;
    tutorName: string;
    tutorEmail: string;
    startTime: Date;
    endTime: Date;
    meetingLink: string | null;
};
export declare const sendBookingConfirmation: (payload: BookingEmailPayload) => Promise<boolean>;
export declare const sendBookingCancellation: (payload: BookingEmailPayload) => Promise<void>;
export declare const sendBookingCompletion: (payload: BookingEmailPayload) => Promise<void>;
//# sourceMappingURL=mailer.d.ts.map