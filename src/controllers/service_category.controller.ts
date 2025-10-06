import { Request, Response } from 'express';
import prisma from '../models/prisma';

export class ServiceCategoryController {
  async getAllCategories(req: Request, res: Response) {
    const categories = await prisma.service_categories.findMany();
    res.json(categories);
  }

  async getCategoryById(req: Request, res: Response) {
    const { id } = req.params;
    const category = await prisma.service_categories.findUnique({ where: { id } });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);
  }

async createCategory(req: Request, res: Response) {
  const { id, name, icon, description } = req.body;

  const category = await prisma.service_categories.create({
    data: { id, name, icon, description },
  });

  res.status(201).json(category);
}


  async updateCategory(req: Request, res: Response) {
    const { id } = req.params;
    const { name, icon, description } = req.body;

    const existing = await prisma.service_categories.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const updated = await prisma.service_categories.update({
      where: { id },
      data: { name, icon, description },
    });

    res.json(updated);
  }

  async deleteCategory(req: Request, res: Response) {
    const { id } = req.params;

    const existing = await prisma.service_categories.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Category not found' });
    }

    await prisma.service_categories.delete({ where: { id } });
    res.status(204).send();
  }
}
