import express from "express";
import { UserRole } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/auth";
import RequestValidator from "../../middleware/request_Validetor";
import availabilityRoute from "../availability/availability.route";
import { TutorController } from "./tutor.controller";
import { TutorValidation } from "./tutor.validation";
const TutorRoute = express.Router();
TutorRoute.use("/availability", availabilityRoute);
TutorRoute.put("/profile", auth(UserRole.TUTOR), RequestValidator(TutorValidation.upsert), TutorController.upsertTutorProfile);
export default TutorRoute;
//# sourceMappingURL=tutor.route.js.map