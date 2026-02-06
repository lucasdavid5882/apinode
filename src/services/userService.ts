import bcrypt from 'bcryptjs';
import { User, IUser } from '../models/User';

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  password?: string;
}

export class UserService {
  async createUser(userData: CreateUserData): Promise<IUser> {
    // Verificar se o email já existe
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      const error: any = new Error('Email já está em uso');
      error.statusCode = 409;
      throw error;
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = new User({
      ...userData,
      password: hashedPassword,
    });

    return await user.save();
  }

  async getAllUsers(): Promise<IUser[]> {
    return await User.find().select('-password').sort({ createdAt: -1 });
  }

  async getUserById(id: string): Promise<IUser | null> {
    const user = await User.findById(id).select('-password');
    
    if (!user) {
      const error: any = new Error('Usuário não encontrado');
      error.statusCode = 404;
      throw error;
    }

    return user;
  }

  async updateUser(id: string, userData: UpdateUserData): Promise<IUser> {
    // Verificar se o email já está em uso por outro usuário
    if (userData.email) {
      const existingUser = await User.findOne({ 
        email: userData.email, 
        _id: { $ne: id } 
      });
      if (existingUser) {
        const error: any = new Error('Email já está em uso');
        error.statusCode = 409;
        throw error;
      }
    }

    // Hash da senha se fornecida
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    const user = await User.findByIdAndUpdate(
      id,
      { ...userData },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      const error: any = new Error('Usuário não encontrado');
      error.statusCode = 404;
      throw error;
    }

    return user;
  }

  async deleteUser(id: string): Promise<void> {
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      const error: any = new Error('Usuário não encontrado');
      error.statusCode = 404;
      throw error;
    }
  }
}
