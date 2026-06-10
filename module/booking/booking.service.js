import { BookingCollection } from "../../config/db.js";

export const bookingService = {
  getBookingsByUser: async (userId) => {
    if (!userId) {
      const error = new Error("User id is required");
      error.statusCode = 400;
      throw error;
    }

    return BookingCollection.find({ userId }).toArray();
  },

  createBooking: async (bookingData) => {
    return BookingCollection.insertOne(bookingData);
  },
};
