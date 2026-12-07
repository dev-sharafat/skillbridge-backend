import { Request, Response } from "express";
import { LandingService } from "./landing.service";

const getFeaturedTutors = async (req: Request, res: Response) => {
    const result = await LandingService.getFeaturedTutorsIntoDb()
    res.status(200).json({ success: true, message: "Featured tutors fetched...", data: result })
}

const getTopRatedSubjects = async (req: Request, res: Response) => {
    const result = await LandingService.getTopRatedSubjectsIntoDb()
    res.status(200).json({ success: true, message: "Top rated subjects fetched...", data: result })
}

const getTestimonials = async (req: Request, res: Response) => {
    const result = await LandingService.getTestimonialsIntoDb()
    res.status(200).json({ success: true, message: "Testimonials fetched...", data: result })
}

export const LandingController = {
    getFeaturedTutors,
    getTopRatedSubjects,
    getTestimonials,
}
