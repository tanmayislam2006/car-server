import { bookingService } from "./booking.service.js";

export const bookingController = {
  getBookingsByUser: async (req, res, next) => {
    try {
      const result = await bookingService.getBookingsByUser(req.params.userId);

      res.json({
        success: true,
        count: result.length,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  createBooking: async (req, res, next) => {
    try {
      const result = await bookingService.createBooking(req.body);

      res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
};
