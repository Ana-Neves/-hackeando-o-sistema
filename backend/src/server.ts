import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

import authRoutes from './modules/auth/auth.routes';
import usersRoutes from './modules/users/users.routes';

// Basic API Version Structure
const apiRouter = express.Router();

// Health Check Endpoint
apiRouter.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Register module routes
apiRouter.use('/auth', authRoutes);
apiRouter.use('/users', usersRoutes);

// Register base router
app.use('/api/v1', apiRouter);

// Global Error Handling Middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
