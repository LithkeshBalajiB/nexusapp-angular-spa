import { Router, Request, Response } from 'express';
import { db } from '../data/db';
import { authMiddleware, delayMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', authMiddleware, delayMiddleware, (req: Request, res: Response) => {
  const user = req.user!;
  let records = db.records;

  // Role-based filtering
  if (user.role !== 'admin') {
    records = records.filter(r => r.ownerId === user.id);
  }

  // Optional filters
  const { status, priority, category } = req.query;
  if (status) records = records.filter(r => r.status === status);
  if (priority) records = records.filter(r => r.priority === priority);
  if (category) records = records.filter(r => r.category === category);

  // Enrich with owner name
  const enriched = records.map(r => {
    const owner = db.users.find(u => u.id === r.ownerId);
    return { ...r, ownerName: owner?.name ?? 'Unknown', ownerDept: owner?.department ?? '' };
  });

  return res.json({
    data: enriched,
    total: enriched.length,
    role: user.role
  });
});

export default router;
