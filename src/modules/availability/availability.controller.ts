import { Request, Response } from "express";
import { AvailabilityService } from "./availability.service";

const getAvailability = async (req: Request, res: Response) => {
    const result = await AvailabilityService.getAvailabilityIntoDb(req)
    res.status(200).json({ success: true, message: "Availability fetched successfully...", data: result })
}
const createAvailability = async (req: Request, res: Response) => {
    const result = await AvailabilityService.createAvailabilityIntoDb(req)
    res.status(201).json({ success: true, message: "Availability slot created successfully...", data: result })
}
const updateAvailability = async (req: Request, res: Response) => {
    const result = await AvailabilityService.updateAvailabilityIntoDb(req)
    res.status(200).json({ success: true, message: "Availability slot updated successfully...", data: result })
}
const deleteAvailability = async (req: Request, res: Response) => {
    const result = await AvailabilityService.deleteAvailabilityIntoDb(req)
    res.status(200).json({ success: true, message: "Availability slot deleted successfully...", data: result })
}

export const AvailabilityController = {
    getAvailability,
    createAvailability,
    updateAvailability,
    deleteAvailability,
}
