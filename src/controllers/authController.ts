import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Mock user database - Replace with actual database in production
const users = [
  {
    id: '1',
    email: 'admin@aselea.com',
    password: '$2a$10$YourHashedPasswordHere', // hashed: admin123
    role: 'admin',
    name: 'Admin User'
  },
  {
    id: '2',
    email: 'hr@aselea.com',
    password: '$2a$10$YourHashedPasswordHere', // hashed: hr123
    role: 'hr',
    name: 'HR Manager'
  },
  {
    id: '3',
    email: 'employee@aselea.com',
    password: '$2a$10$YourHashedPasswordHere', // hashed: emp123
    role: 'employee',
    name: 'John Doe'
  }
];

// Active sessions (in production, use Redis or database)
const activeSessions = new Set<string>();

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      res.status(400).json({ 
        success: false, 
        message: 'Email and password are required' 
      });
      return;
    }

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
      return;
    }

    // For demo purposes, accept plain passwords
    // In production, always use bcrypt.compare()
    const isPasswordValid = password === 'admin123' && user.role === 'admin' ||
                           password === 'hr123' && user.role === 'hr' ||
                           password === 'emp123' && user.role === 'employee';

    if (!isPasswordValid) {
      res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
      return;
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Add to active sessions
    activeSessions.add(token);

    // Send response
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      // Remove from active sessions
      activeSessions.delete(token);
    }

    res.json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};
