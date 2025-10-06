// src/routes/booking.routes.ts
import express from 'express';
import { BookingController } from '../controllers/booking.controller';

const router = express.Router();
const bookingController = new BookingController();

// Async handler for catching async errors
const asyncHandler = (fn: any) => (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => Promise.resolve(fn(req, res, next)).catch(next);

// CRUD Endpoints for bookings
router.post('/', asyncHandler(bookingController.createBooking.bind(bookingController)));
router.get('/', asyncHandler(bookingController.getBookings.bind(bookingController)));
router.get('/:id', asyncHandler(bookingController.getBookingById.bind(bookingController)));
router.put('/:id', asyncHandler(bookingController.updateBooking.bind(bookingController)));
router.delete('/:id', asyncHandler(bookingController.deleteBooking.bind(bookingController)));

export default router;
