import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  userId: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'general' | 'admin';
  status: 'active' | 'inactive';
  department: string;
  lastLogin: string | null;
  createdAt: string;
}

export interface Record {
  id: string;
  ownerId: string;
  title: string;
  category: string;
  status: 'pending' | 'approved' | 'rejected' | 'in-review';
  priority: 'low' | 'medium' | 'high' | 'critical';
  amount: number;
  createdAt: string;
  updatedAt: string;
  description: string;
}

// In-memory DB (NoSQL document style)
export const db: { users: User[]; records: Record[] } = {
  users: [],
  records: []
};

export async function seedDatabase() {
  const hash = (pw: string) => bcrypt.hashSync(pw, 10);

  db.users = [
    {
      id: uuidv4(),
      userId: 'admin01',
      name: 'Arjun Sharma',
      email: 'arjun.sharma@nexusapp.io',
      passwordHash: hash('Admin@123'),
      role: 'admin',
      status: 'active',
      department: 'Engineering',
      lastLogin: new Date(Date.now() - 3600000).toISOString(),
      createdAt: new Date('2023-01-15').toISOString()
    },
    {
      id: uuidv4(),
      userId: 'admin02',
      name: 'Priya Nair',
      email: 'priya.nair@nexusapp.io',
      passwordHash: hash('Admin@456'),
      role: 'admin',
      status: 'active',
      department: 'Operations',
      lastLogin: new Date(Date.now() - 7200000).toISOString(),
      createdAt: new Date('2023-02-20').toISOString()
    },
    {
      id: uuidv4(),
      userId: 'user01',
      name: 'Karthik Raj',
      email: 'karthik.raj@nexusapp.io',
      passwordHash: hash('User@123'),
      role: 'general',
      status: 'active',
      department: 'Finance',
      lastLogin: new Date(Date.now() - 86400000).toISOString(),
      createdAt: new Date('2023-03-10').toISOString()
    },
    {
      id: uuidv4(),
      userId: 'user02',
      name: 'Meera Iyer',
      email: 'meera.iyer@nexusapp.io',
      passwordHash: hash('User@456'),
      role: 'general',
      status: 'active',
      department: 'Marketing',
      lastLogin: null,
      createdAt: new Date('2023-04-05').toISOString()
    }
  ];

  const categories = ['Budget Request', 'Leave Application', 'Asset Requisition', 'Travel Claim', 'Project Approval'];
  const statuses: Record['status'][] = ['pending', 'approved', 'rejected', 'in-review'];
  const priorities: Record['priority'][] = ['low', 'medium', 'high', 'critical'];

  db.records = db.users.flatMap((user, ui) =>
    Array.from({ length: 6 }, (_, i) => ({
      id: uuidv4(),
      ownerId: user.id,
      title: `${categories[i % categories.length]} #${(ui + 1) * 10 + i + 1}`,
      category: categories[i % categories.length],
      status: statuses[(ui + i) % statuses.length],
      priority: priorities[(ui * 2 + i) % priorities.length],
      amount: Math.round((Math.random() * 50000 + 1000) * 100) / 100,
      description: `Submitted by ${user.name} for department ${user.department}.`,
      createdAt: new Date(Date.now() - (i + 1) * 86400000 * 3).toISOString(),
      updatedAt: new Date(Date.now() - i * 86400000).toISOString()
    }))
  );

  console.log(`✅ Seeded ${db.users.length} users and ${db.records.length} records`);
}
