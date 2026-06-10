import express from 'express'
import cors from "cors";
import { bookingRoutes } from './module/booking/booking.route.js';
import { carController } from './module/car/car.controller.js';
import { carRoutes } from './module/car/car.route.js';

const app = express()

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Car server is ready',
    });
})

app.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'ok',
        uptime: process.uptime(),
    });
});

app.use('/cars', carRoutes);
app.use('/AddCar', carRoutes);
app.use('/booking', bookingRoutes);
app.get('/my-addCar', carController.getMyCars);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
    });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal server error',
    });
});

export { app };
