import { ObjectId } from "mongodb";
import { carrentCollection } from "../../config/db.js";

const toObjectId = (id) => {
  if (!ObjectId.isValid(id)) {
    const error = new Error("Invalid car id");
    error.statusCode = 400;
    throw error;
  }

  return new ObjectId(id);
};

export const carService = {
  getAllCars: async (search) => {
    let filter = {};

    if (search && search !== "undefined") {
      filter = {
        $or: [
          { carName: { $regex: search, $options: "i" } },
          { brand: { $regex: search, $options: "i" } },
        ],
      };
    }

    return carrentCollection.find(filter).toArray();
  },

  getMyCars: async (email) => {
    if (!email) {
      const error = new Error("Email query parameter is required");
      error.statusCode = 400;
      throw error;
    }

    return carrentCollection.find({ createdBy: email }).toArray();
  },

  getCarById: async (id) => {
    const car = await carrentCollection.findOne({ _id: toObjectId(id) });

    if (!car) {
      const error = new Error("Car not found");
      error.statusCode = 404;
      throw error;
    }

    return car;
  },

  createCar: async (carData) => {
    return carrentCollection.insertOne(carData);
  },

  updateCar: async (id, updateData) => {
    return carrentCollection.updateOne(
      { _id: toObjectId(id) },
      { $set: updateData }
    );
  },

  deleteCar: async (id) => {
    return carrentCollection.deleteOne({ _id: toObjectId(id) });
  },
};
