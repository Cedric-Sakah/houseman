import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

/**
 * Hashes a plain text password using bcrypt.
 * @param password Plain text password.
 * @returns Hashed password.
 */
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(password, salt);
};

/**
 * Compares a plain text password with a hashed password.
 * @param password Plain text password.
 * @param hashed Hashed password from DB.
 * @returns True if passwords match, false otherwise.
 */
export const comparePasswords = async (password: string, hashed: string): Promise<boolean> => {
  return bcrypt.compare(password, hashed);
};
