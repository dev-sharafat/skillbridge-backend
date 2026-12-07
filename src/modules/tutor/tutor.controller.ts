import { Request, Response } from "express";
import { TutorService } from "./tutor.service";

const upsertTutorProfile = async (req: Request, res: Response) => {
    const result = await TutorService.upsertTutorProfileIntoDb(req)
    res.status(200).json({ success: true, message: "Tutor profile saved successfully...", data: result })
}
const getAllTutors = async (req: Request, res: Response) => {
    const result = await TutorService.getAllTutorsIntoDb(req)
    res.status(200).json({ success: true, message: "Tutors fetched successfully...", data: result })
}
const getTutorById = async (req: Request, res: Response) => {
    const result = await TutorService.getTutorByIdIntoDb(req)
    res.status(200).json({ success: true, message: "Tutor fetched successfully...", data: result })
}

export const TutorController = {
    upsertTutorProfile,
    getAllTutors,
    getTutorById,
}
