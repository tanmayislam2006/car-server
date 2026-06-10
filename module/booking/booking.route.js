import { Router } from "express";
import { verifyToken } from "../../middleware/validation.js";
import { bookingController } from "./booking.controller.js";

const router = Router();

router.get("/:userId", bookingController.getBookingsByUser);
router.post("/", verifyToken, bookingController.createBooking);

export const bookingRoutes = router;
