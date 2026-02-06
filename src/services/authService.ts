import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export class AuthService {
  async register(userData: { name: string; email: string; password: string }): Promise<AuthResponse> {
    // Verificar se o email já existe
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      const error: any = new Error('Email já está em uso');
      error.statusCode = 409;
      throw error;
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Criar usuário
    const user = new User({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
    });

    await user.save();

    // Gerar token JWT
    const token = this.generateToken(user._id.toString());

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
    };
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Buscar usuário com senha
    const user = await User.findOne({ email: credentials.email }).select('+password');
    
    if (!user) {
      const error: any = new Error('Credenciais inválidas');
      error.statusCode = 401;
      throw error;
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
    
    if (!isPasswordValid) {
      const error: any = new Error('Credenciais inválidas');
      error.statusCode = 401;
      throw error;
    }

    // Gerar token JWT
    const token = this.generateToken(user._id.toString());

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
    };
  }

  private generateToken(userId: string): string {
    const jwtSecret = process.env.JWT_SECRET;
    const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';

    if (!jwtSecret) {
      throw new Error('JWT_SECRET não configurado');
    }

    return jwt.sign({ userId }, jwtSecret, {
      expiresIn: jwtExpiresIn,
    });
  }
}
