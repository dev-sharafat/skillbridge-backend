import express from "express";
import { UserRole } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/auth";
import RequestValidator from "../../middleware/request_Validetor";
import { AvailabilityController } from "./availability.controller";
import { AvailabilityValidation } from "./availability.validation";

const availabilityRoute = express.Router();

availabilityRoute.get(
  "/",
  auth(UserRole.TUTOR, UserRole.STUDENT),
  AvailabilityController.getAvailability,
);

availabilityRoute.post(
  "/",
  auth(UserRole.TUTOR),
  RequestValidator(AvailabilityValidation.create),
  AvailabilityController.createAvailability,
);

availabilityRoute.put(
  "/:id",
  auth(UserRole.TUTOR),
  RequestValidator(AvailabilityValidation.update),
  AvailabilityController.updateAvailability,
);

availabilityRoute.delete(
  "/:id",
  auth(UserRole.TUTOR),
  AvailabilityController.deleteAvailability,
);

export default availabilityRoute;
