import { Router } from "express";
import { carController } from "./car.controller.js";
import { verifyToken } from "../../middleware/validation.js";

const router = Router();

router.get("/", carController.getAllCars);
router.get("/all", carController.getAllCars);
router.get("/my-addCar", carController.getMyCars);
router.post("/", carController.createCar);
router.get("/:id", verifyToken, carController.getCarById);
router.patch("/:id", carController.updateCar);
router.delete("/:id", carController.deleteCar);

export const carRoutes = router;
