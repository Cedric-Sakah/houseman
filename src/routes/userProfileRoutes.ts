// routes/userProfileRoutes.ts
import express from 'express';
import { UserProfileController } from '../controllers/userProfileController';

const router = express.Router();
const userProfileController = new UserProfileController();

// Async handler for catching async errors
const asyncHandler = (fn: any) => (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => Promise.resolve(fn(req, res, next)).catch(next);

// CRUD Endpoints for user profiles
router.post('/', asyncHandler(userProfileController.createProfile.bind(userProfileController)));
router.get('/', asyncHandler(userProfileController.getProfiles.bind(userProfileController)));
router.get('/:id', asyncHandler(userProfileController.getProfileById.bind(userProfileController)));
router.put('/:id', asyncHandler(userProfileController.updateProfile.bind(userProfileController)));
router.delete('/:id', asyncHandler(userProfileController.deleteProfile.bind(userProfileController)));

export default router;
