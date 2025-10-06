import { Request, Response } from 'express';
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  softDeleteUser
} from '../models/user.model';

export class UserController {
  async registerUser(req: Request, res: Response) {
    try {
      const user = await createUser(req.body);
      return res.status(201).json({ user });
    } catch (error) {
      return res.status(500).json({ error: 'Could not register user' });
    }
  }

  async getUsers(_req: Request, res: Response) {
    try {
      const users = await getAllUsers();
      return res.json({ users });
    } catch {
      return res.status(500).json({ error: 'Failed to retrieve users' });
    }
  }

  async getUser(req: Request, res: Response) {
    try {
      const user = await getUserById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.json({ user });
    } catch {
      return res.status(500).json({ error: 'Failed to get user' });
    }
  }

  async updateUserById(req: Request, res: Response) {
    try {
      const user = await updateUser(req.params.id, req.body);
      return res.json({ user });
    } catch {
      return res.status(500).json({ error: 'Failed to update user' });
    }
  }

async deleteUser(req: Request, res: Response) {
  const userId = req.params.id;
  try {
    const deleted = await softDeleteUser(userId);
    return res.json({ message: 'User deactivated', user: deleted });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Failed to delete user' });
  }
}

}
 