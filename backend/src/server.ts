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
import opportunitiesRoutes from './modules/opportunities/opportunities.routes';
import missionsRoutes from './modules/missions/missions.routes';
import resourcesRoutes from './modules/resources/resources.routes';
import guidesRoutes from './modules/guides/guides.routes';
import roleModelsRoutes from './modules/roleModels/roleModels.routes';

// Basic API Version Structure
const apiRouter = express.Router();

// Health Check Endpoint
apiRouter.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Register module routes
apiRouter.use('/auth', authRoutes);
apiRouter.use('/users', usersRoutes.student);
apiRouter.use('/opportunities', opportunitiesRoutes);
apiRouter.use('/missions', missionsRoutes.student);
apiRouter.use('/resources', resourcesRoutes.student);
apiRouter.use('/guides', guidesRoutes.student);
apiRouter.use('/role-models', roleModelsRoutes.student);

// Admin routes
import dashboardRoutes from './modules/admin/dashboard.routes';
import capitalsRoutes from './modules/capitals/capitals.routes';
apiRouter.use('/admin/dashboard', dashboardRoutes);
apiRouter.use('/admin/users', usersRoutes.admin);
apiRouter.use('/admin/capitals', capitalsRoutes.admin);
apiRouter.use('/admin/missions', missionsRoutes.admin);
apiRouter.use('/admin/resources', resourcesRoutes.admin);
apiRouter.use('/admin/guides', guidesRoutes.admin);
apiRouter.use('/admin/role-models', roleModelsRoutes.admin);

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
