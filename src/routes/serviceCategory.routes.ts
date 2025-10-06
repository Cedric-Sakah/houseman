import express from 'express';
import { ServiceCategoryController } from '../controllers/service_category.controller';

const router = express.Router();
const serviceCategoryController = new ServiceCategoryController();

// Async handler for catching async errors
const asyncHandler = (fn: any) => (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => Promise.resolve(fn(req, res, next)).catch(next);

// CRUD Endpoints for service categories
router.post('/', asyncHandler(serviceCategoryController.createCategory.bind(serviceCategoryController)));
router.get('/', asyncHandler(serviceCategoryController.getAllCategories.bind(serviceCategoryController)));
router.get('/:id', asyncHandler(serviceCategoryController.getCategoryById.bind(serviceCategoryController)));
router.put('/:id', asyncHandler(serviceCategoryController.updateCategory.bind(serviceCategoryController)));
router.delete('/:id', asyncHandler(serviceCategoryController.deleteCategory.bind(serviceCategoryController)));

export default router;
