import express from 'express';
import { UserController } from '../controllers/user.controller';

const router = express.Router();
const userController = new UserController();

// Async handler to catch errors in async route handlers
const asyncHandler = (fn: any) => (req: express.Request, res: express.Response, next: express.NextFunction) =>
  Promise.resolve(fn(req, res, next)).catch(next);

router.post('/', asyncHandler(userController.registerUser.bind(userController)));
router.get('/', asyncHandler(userController.getUsers.bind(userController)));
router.get('/:id', asyncHandler(userController.getUser.bind(userController)));
router.put('/:id', asyncHandler(userController.updateUserById.bind(userController)));
router.delete('/:id', asyncHandler(userController.deleteUser.bind(userController)));

export default router;
