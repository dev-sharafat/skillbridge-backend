import { ReviewService } from "./review.service";
const createReview = async (req, res) => {
    const result = await ReviewService.createReviewIntoDb(req);
    res.status(201).json({ success: true, message: "Your review has been submitted...", data: result });
};
const getReviewsByTutor = async (req, res) => {
    const result = await ReviewService.getReviewsByTutorIntoDb(req);
    res.status(200).json({ success: true, message: "Reviews fetched successfully...", data: result });
};
export const ReviewController = {
    createReview,
    getReviewsByTutor,
};
//# sourceMappingURL=review.controller.js.map