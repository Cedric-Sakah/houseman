import express from 'express';
import dotenv from 'dotenv';
import pool from './config/db';
import userRoutes from './routes/userRoutes';
import bookingRoutes from './routes/bookingRoutes';
import userProfileRoutes from './routes/userProfileRoutes';
import serviceCategoryRoutes from './routes/serviceCategory.routes';


dotenv.config();

const app = express();

app.use(express.json());

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('🔥 Error:', err); // ✅ This logs errors to terminal
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/user-profiles', userProfileRoutes);
app.use('/api/service-categories', serviceCategoryRoutes);


// Health check or DB test route
app.get('/api/health', async (_req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      success: true,
      message: 'API is running',
      dbTime: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Database connection failed' });
  }
});

export default app;
