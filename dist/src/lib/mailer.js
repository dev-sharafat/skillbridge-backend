import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.USER_NAME,
        pass: process.env.USER_PASSWORD,
    },
});
const hasCredentials = Boolean(process.env.USER_NAME && process.env.USER_PASSWORD);
const fromAddress = process.env.MAIL_FROM ?? process.env.USER_NAME ?? "no-reply@skillbridge.local";
const formatSession = (payload) => {
    const start = payload.startTime.toISOString();
    const end = payload.endTime.toISOString();
    return `Session time: ${start} - ${end}\nGoogle Meet link: ${payload.meetingLink ?? "Not available"}`;
};
const deliver = async (mail) => {
    if (!hasCredentials) {
        console.warn("Mail credentials are not configured; skipping email delivery");
        return false;
    }
    try {
        await transporter.sendMail({
            from: fromAddress,
            to: mail.to,
            subject: mail.subject,
            text: mail.text,
        });
        return true;
    }
    catch (error) {
        console.error("Failed to send email", error);
        return false;
    }
};
export const sendBookingConfirmation = async (payload) => {
    const text = [
        `Hi ${payload.studentName},`,
        ``,
        `Your session with ${payload.tutorName} is confirmed (Booking ${payload.bookingId}).`,
        formatSession(payload),
    ].join("\n");
    const studentSent = await deliver({
        to: payload.studentEmail,
        subject: "Your SkillBridge session is confirmed",
        text,
    });
    await deliver({
        to: payload.tutorEmail,
        subject: "A SkillBridge session has been booked",
        text: [
            `Hi ${payload.tutorName},`,
            ``,
            `${payload.studentName} booked a session with you (Booking ${payload.bookingId}).`,
            formatSession(payload),
        ].join("\n"),
    });
    return studentSent;
};
export const sendBookingCancellation = async (payload) => {
    const text = [
        `Booking ${payload.bookingId} has been cancelled.`,
        `Student: ${payload.studentName}`,
        `Tutor: ${payload.tutorName}`,
        `Original session: ${payload.startTime.toISOString()} - ${payload.endTime.toISOString()}`,
    ].join("\n");
    await deliver({
        to: payload.studentEmail,
        subject: "Your SkillBridge session was cancelled",
        text,
    });
    await deliver({
        to: payload.tutorEmail,
        subject: "A SkillBridge session was cancelled",
        text,
    });
};
export const sendBookingCompletion = async (payload) => {
    await deliver({
        to: payload.studentEmail,
        subject: "Your SkillBridge session is complete",
        text: [
            `Hi ${payload.studentName},`,
            ``,
            `Your session with ${payload.tutorName} is marked complete.`,
            `You can now leave a review for this session.`,
            formatSession(payload),
        ].join("\n"),
    });
};
//# sourceMappingURL=mailer.js.map