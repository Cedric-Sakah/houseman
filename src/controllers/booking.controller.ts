// src/controllers/booking.controller.ts
import { Request, Response } from 'express';
import {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking
} from '../models/booking.model';

export class BookingController {
  async createBooking(req: Request, res: Response) {
    const booking = await createBooking(req.body);
    res.status(201).json({ booking });
  }

  async getBookings(_req: Request, res: Response) {
    const bookings = await getAllBookings();
    res.json({ bookings });
  }

  async getBookingById(req: Request, res: Response) {
    const booking = await getBookingById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json({ booking });
  }

  async updateBooking(req: Request, res: Response) {
    const booking = await updateBooking(req.params.id, req.body);
    res.json({ booking });
  }

  async deleteBooking(req: Request, res: Response) {
    const booking = await deleteBooking(req.params.id);
    res.json({ message: 'Booking deleted', booking });
  }
}
