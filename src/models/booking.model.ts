import db from '../config/db';
import { v4 as uuidv4 } from 'uuid';

export interface CreateBookingInput {
  client_id: string;
  provider_id: string;
  service_id: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  scheduled_date: string;
  scheduled_time: string;
  address: string;
  notes?: string;
  price: number;
  currency?: string;
}

// ✅ Create Booking
export const createBooking = async (data: CreateBookingInput) => {
  const id = uuidv4();
  const result = await db.query(
    `
    INSERT INTO bookings (
      id, client_id, provider_id, service_id, status,
      scheduled_date, scheduled_time, address, notes,
      price, currency, created_at, updated_at
    )
    VALUES (
      $1,$2,$3,$4,$5,
      $6,$7,$8,$9,
      $10,$11,NOW(),NOW()
    )
    RETURNING *;
    `,
    [
      id,
      data.client_id,
      data.provider_id,
      data.service_id,
      data.status,
      data.scheduled_date,
      data.scheduled_time,
      data.address,
      data.notes || '',
      data.price,
      data.currency || 'XAF',
    ]
  );

  return result.rows[0];
};

// ✅ Get All Bookings
export const getAllBookings = async () => {
  const result = await db.query(`SELECT * FROM bookings`);
  return result.rows;
};

// ✅ Get Booking By ID
export const getBookingById = async (id: string) => {
  const result = await db.query(
    `SELECT * FROM bookings WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

// ✅ Update Booking
export const updateBooking = async (id: string, updates: Partial<CreateBookingInput>) => {
  const fields = [];
  const values = [];
  let index = 1;

  for (const key in updates) {
    fields.push(`${key} = $${index}`);
    values.push((updates as any)[key]);
    index++;
  }

  values.push(id);

  const query = `
    UPDATE bookings
    SET ${fields.join(', ')}, updated_at = NOW()
    WHERE id = $${index}
    RETURNING *;
  `;

  const result = await db.query(query, values);
  return result.rows[0];
};

// ✅ Delete Booking (Hard Delete)
export const deleteBooking = async (id: string) => {
  const result = await db.query(
    `DELETE FROM bookings WHERE id = $1 RETURNING id`,
    [id]
  );
  return result.rows[0];
};
