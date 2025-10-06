import { PrismaClient, Role } from '@prisma/client';
import { hashPassword } from '../utils/hash';

const prisma = new PrismaClient();

export interface CreateUserInput {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: Role;
  phone: string;
  avatar_url?: string;
}

export const createUser = async (data: CreateUserInput) => {
  const password_hash = await hashPassword(data.password);

  return prisma.users.create({
    data: {
      email: data.email,
      password_hash,
      first_name: data.first_name,
      last_name: data.last_name,
      role: data.role,
      phone: data.phone,
      avatar_url: data.avatar_url || null,
      is_active: true,
      is_verified: false,
    },
    select: {
      id: true,
      email: true,
      first_name: true,
      last_name: true,
      role: true,
      phone: true,
      avatar_url: true,
      is_active: true,
      is_verified: true,
      created_at: true,
      updated_at: true,
    }
  });
};

export const getAllUsers = async () => {
  return prisma.users.findMany({
    where: { is_active: true },
    orderBy: { created_at: 'desc' },
  });
};

export const getUserById = async (id: string) => {
  return prisma.users.findUnique({
    where: { id },
  });
};

export const updateUser = async (id: string, updates: Partial<Omit<CreateUserInput, 'password'>>) => {
  return prisma.users.update({
    where: { id },
    data: {
      email: updates.email,
      first_name: updates.first_name,
      last_name: updates.last_name,
      role: updates.role,
      phone: updates.phone,
      avatar_url: updates.avatar_url,
      updated_at: new Date(),
    },
  });
};

export const softDeleteUser = async (id: string) => {
  return prisma.users.update({
    where: { id },
    data: {
      is_active: false,
      updated_at: new Date(),
    },
    select: {
      id: true,
      is_active: true,
    }
  });
};