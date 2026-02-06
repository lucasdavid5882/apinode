import { Request, Response, NextFunction } from 'express';
import { PostService } from '../services/postService';
import { AuthRequest } from '../middleware/auth';

const postService = new PostService();

export class PostController {
  async createPost(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { title, content } = req.body;
      const userId = req.userId!;

      const post = await postService.createPost({
        title,
        content,
        author: userId,
      });

      res.status(201).json({
        success: true,
        data: post,
        message: 'Post criado com sucesso',
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllPosts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = req.query.page ? parseInt(req.query.page as string, 10) : undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : undefined;

      const options = page && limit ? { page, limit } : undefined;
      const result = await postService.getAllPosts(options);

      res.status(200).json({
        success: true,
        data: result,
        ...(options && {
          pagination: {
            page: (result as any).page,
            totalPages: (result as any).totalPages,
            total: (result as any).total,
          },
        }),
      });
    } catch (error) {
      next(error);
    }
  }

  async getPostById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const post = await postService.getPostById(id);

      res.status(200).json({
        success: true,
        data: post,
      });
    } catch (error) {
      next(error);
    }
  }

  async getPostsByUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId } = req.params;
      const page = req.query.page ? parseInt(req.query.page as string, 10) : undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : undefined;

      const options = page && limit ? { page, limit } : undefined;
      const result = await postService.getPostsByUser(userId, options);

      res.status(200).json({
        success: true,
        data: result,
        ...(options && {
          pagination: {
            page: (result as any).page,
            totalPages: (result as any).totalPages,
            total: (result as any).total,
          },
        }),
      });
    } catch (error) {
      next(error);
    }
  }

  async updatePost(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      const userId = req.userId!;

      const post = await postService.updatePost(id, { title, content }, userId);

      res.status(200).json({
        success: true,
        data: post,
        message: 'Post atualizado com sucesso',
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePost(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.userId!;

      await postService.deletePost(id, userId);

      res.status(200).json({
        success: true,
        message: 'Post deletado com sucesso',
      });
    } catch (error) {
      next(error);
    }
  }
}
