import { carService } from "./car.service.js";

export const carController = {
  getAllCars: async (req, res, next) => {
    try {
      const search = req.query.search;
      const result = await carService.getAllCars(search);

      res.json({
        success: true,
        count: result.length,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  getMyCars: async (req, res, next) => {
    try {
      const result = await carService.getMyCars(req.query.email);

      res.json({
        success: true,
        count: result.length,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  getCarById: async (req, res, next) => {
    try {
      const result = await carService.getCarById(req.params.id);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  createCar: async (req, res, next) => {
    try {
      const result = await carService.createCar(req.body);

      res.status(201).json({
        success: true,
        message: "Car created successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  updateCar: async (req, res, next) => {
    try {
      const result = await carService.updateCar(req.params.id, req.body);

      res.json({
        success: true,
        message: "Car updated successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  deleteCar: async (req, res, next) => {
    try {
      const result = await carService.deleteCar(req.params.id);

      res.json({
        success: true,
        message: "Car deleted successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
};
