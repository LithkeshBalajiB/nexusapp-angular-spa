import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data/db';
import { authMiddleware, adminMiddleware } from '../middleware/auth';

const router = Router();

// GET all users (admin only)
router.get('/', authMiddleware, adminMiddleware, (_req: Request, res: Response) => {
  const safeUsers = db.users.map(({ passwordHash: _, ...u }) => u);
  res.json({ data: safeUsers, total: safeUsers.length });
});

// GET single user
router.get('/:id', authMiddleware, adminMiddleware, (req: Request, res: Response) => {
  const user = db.users.find(u => u.id === req.params['id']);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { passwordHash: _, ...safeUser } = user;
  return res.json(safeUser);
});

// POST create user
router.post('/', authMiddleware, adminMiddleware, async (req: Request, res: Response) => {
  const { userId, name, email, password, role, department } = req.body;
  if (!userId || !name || !email || !password || !role) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  if (db.users.find(u => u.userId === userId)) {
    return res.status(409).json({ message: 'User ID already exists' });
  }
  const newUser = {
    id: uuidv4(),
    userId,
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    role: role as 'general' | 'admin',
    status: 'active' as const,
    department: department || 'General',
    lastLogin: null,
    createdAt: new Date().toISOString()
  };
  db.users.push(newUser);
  const { passwordHash: _, ...safeUser } = newUser;
  return res.status(201).json(safeUser);
});

// PUT update user
router.put('/:id', authMiddleware, adminMiddleware, async (req: Request, res: Response) => {
  const idx = db.users.findIndex(u => u.id === req.params['id']);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  const { name, email, role, department, status, password } = req.body;
  const user = db.users[idx];
  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  if (department) user.department = department;
  if (status) user.status = status;
  if (password) user.passwordHash = bcrypt.hashSync(password, 10);
  const { passwordHash: _, ...safeUser } = user;
  return res.json(safeUser);
});

// DELETE user
router.delete('/:id', authMiddleware, adminMiddleware, (req: Request, res: Response) => {
  const idx = db.users.findIndex(u => u.id === req.params['id']);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  db.users.splice(idx, 1);
  return res.json({ message: 'User deleted successfully' });
});

export default router;
