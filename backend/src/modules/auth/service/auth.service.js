import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../../../config/env.js';
import { AppError } from '../../../exceptions/AppError.js';
import {
  createUser,
  findUserByEmail,
  findUserByUsername,
  generateNextUserId,
} from '../repositories/auth.repository.js';

const SALT_ROUNDS = 10;

export async function loginUser({ email, password }) {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new AppError('Login gagal, email atau password salah', 400);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Login gagal, email atau password salah', 400);
  }

  const token = jwt.sign(
    {
      sub: user.id,
      email: user.email,
      username: user.username,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  return { token };
}

export async function registerUser({ username, email, password }) {
  const [existingEmail, existingUsername] = await Promise.all([
    findUserByEmail(email),
    findUserByUsername(username),
  ]);

  if (existingEmail || existingUsername) {
    throw new AppError('register gagal', 400);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const id = await generateNextUserId();

  const user = await createUser({
    id,
    username,
    email,
    password: hashedPassword,
  });

  return { email: user.email };
}
