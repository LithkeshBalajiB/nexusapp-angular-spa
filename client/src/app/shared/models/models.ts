// src/app/shared/models/user.model.ts
export interface User {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: 'general' | 'admin';
  status: 'active' | 'inactive';
  department: string;
  lastLogin: string | null;
  createdAt: string;
}

export interface LoginRequest {
  userId: string;
  password: string;
  role: 'general' | 'admin';
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresIn: number;
}

// src/app/shared/models/record.model.ts
export interface AppRecord {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerDept: string;
  title: string;
  category: string;
  status: 'pending' | 'approved' | 'rejected' | 'in-review';
  priority: 'low' | 'medium' | 'high' | 'critical';
  amount: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}
