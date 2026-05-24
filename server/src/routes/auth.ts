import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../data/db';
import { JWT_SECRET } from '../middleware/auth';

const router = Router();

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { userId, password, role } = req.body;

    if (!userId || !password || !role) {
      return res.status(400).json({ message: 'userId, password and role are required' });
    }

    const user = db.users.find(
      u => u.userId === userId && u.role === role && u.status === 'active'
    );

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials or role mismatch' });
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date().toISOString();

    const token = jwt.sign(
      { userId: user.userId, id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    const { passwordHash: _, ...safeUser } = user;

    return res.json({
      token,
      user: safeUser,
      expiresIn: 28800
    });
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/logout', (_req: Request, res: Response) => {
  res.json({ message: 'Logged out successfully' });
});

export default router;
