// controllers/userProfileController.ts
import { Request, Response } from 'express';
import prisma from '../models/prisma';

export class UserProfileController {
  async createProfile(req: Request, res: Response) {
    try {
      const { user_id, bio, address, location, service_area } = req.body;
      const profile = await prisma.user_profiles.create({
        data: { user_id, bio, address, location, service_area },
      });
      res.status(201).json(profile);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getProfiles(_req: Request, res: Response) {
    try {
      const profiles = await prisma.user_profiles.findMany();
      res.status(200).json(profiles);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getProfileById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const profile = await prisma.user_profiles.findUnique({ where: { id } });
      if (!profile) {
        return res.status(404).json({ message: 'Profile not found' });
      }
      res.status(200).json(profile);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateProfile(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { bio, address, location, service_area } = req.body;
      const updated = await prisma.user_profiles.update({
        where: { id },
        data: { bio, address, location, service_area },
      });
      res.status(200).json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteProfile(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await prisma.user_profiles.delete({ where: { id } });
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
