import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../../config/prisma';
import { AuthRequest } from '../../middlewares/auth.middleware';

/**
 * Responsabilidade:
 * Este módulo gerencia o registro de usuários, autenticação (login),
 * e recuperação de dados da sessão ativa.
 *
 * É responsável por criar a fundação do perfil do estudante e seus Capitais
 * no momento do registro, assegurando integridade transacional.
 */

const generateToken = (id: string, role: string) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  const secret = process.env.JWT_SECRET;
  return jwt.sign({ id, role }, secret, { expiresIn: '7d' });
};

/**
 * Cria um novo User com a role "STUDENT".
 * 
 * Durante a criação, os 5 Capitais base são provisionados transacionalmente.
 * Se os capitais não existirem no banco, atua como fallback gerando-os.
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ error: 'Name, email, and password are required.' });
      return;
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      res.status(400).json({ error: 'Email already in use.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          name,
          email,
          passwordHash,
          role: 'STUDENT',
        },
      });

      let capitalTypes = await tx.capitalType.findMany();
      
      const coreCapitals = ['ECONOMIC', 'CULTURAL', 'SOCIAL', 'SYMBOLIC', 'EMOTIONAL'];
      for (const capName of coreCapitals) {
        if (!capitalTypes.find((ct) => ct.name === capName)) {
          const newCap = await tx.capitalType.create({ data: { name: capName } });
          capitalTypes.push(newCap);
        }
      }

      if (capitalTypes.length > 0) {
        const userCapitalsData = capitalTypes.map((ct) => ({
          userId: newUser.id,
          capitalTypeId: ct.id,
          level: 1,
          currentPoints: 0,
        }));
        
        await tx.userCapital.createMany({
          data: userCapitalsData,
        });
      }

      return newUser;
    });

    const token = generateToken(user.id, user.role);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
        profile: null,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error during registration.' });
  }
};

/**
 * Valida credenciais e gera o JWT.
 * 
 * Rejeita explicitamente contas que sofreram bloqueio via painel administrativo (isActive: false).
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const user = await prisma.user.findUnique({ 
      where: { email },
      include: { profile: true }
    });
    
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    // Intercepta tentativas de login de usuários bloqueados pelo sistema
    if (!user.isActive) {
      res.status(403).json({ error: 'Forbidden. User account is blocked.' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const token = generateToken(user.id, user.role);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
        profile: user.profile,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during login.' });
  }
};

/**
 * Recupera o perfil completo do usuário logado (usando o ID extraído do JWT).
 * Traz as informações de status dos Capitais associados a ele.
 */
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        location: true,
        createdAt: true,
        profile: true,
        capitals: {
          include: { capitalType: true }
        },
      },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    res.json({ user });
  } catch (error) {
    console.error('Get me error:', error);
    res.status(500).json({ error: 'Internal server error fetching user profile.' });
  }
};
