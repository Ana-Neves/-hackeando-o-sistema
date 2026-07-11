import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

/**
 * Responsabilidade:
 * Middleware de segurança base. Exige que a requisição possua um token JWT válido.
 * Anexa o ID e a role do usuário decodificados à requisição.
 * Impede ativamente a passagem de usuários bloqueados (isActive: false) no sistema.
 */
export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Unauthorized. No token provided.' });
      return;
    }

    const token = authHeader.split(' ')[1];
    
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }
    const secret = process.env.JWT_SECRET;

    const decoded = jwt.verify(token, secret) as { id: string; role: string };
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { isActive: true }
    });

    if (!user) {
      res.status(401).json({ error: 'Unauthorized. User not found.' });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ error: 'Forbidden. User account is blocked.' });
      return;
    }

    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();
  } catch (error) {
    if (error instanceof Error && error.message === 'JWT_SECRET is not defined in environment variables') {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
      return;
    }
    res.status(401).json({ error: 'Unauthorized. Invalid token.' });
  }
};
