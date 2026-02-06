import { Post, IPost } from '../models/Post';

export interface CreatePostData {
  title: string;
  content: string;
  author: string;
}

export interface UpdatePostData {
  title?: string;
  content?: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginatedPosts {
  posts: IPost[];
  total: number;
  page: number;
  totalPages: number;
}

export class PostService {
  async createPost(postData: CreatePostData): Promise<IPost> {
    const post = new Post(postData);
    return await post.save();
  }

  async getAllPosts(options?: PaginationOptions): Promise<PaginatedPosts | IPost[]> {
    if (options) {
      const { page, limit } = options;
      const skip = (page - 1) * limit;

      const [posts, total] = await Promise.all([
        Post.find()
          .populate('author', 'name email')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit),
        Post.countDocuments(),
      ]);

      return {
        posts,
        total,
        page,
        totalPages: Math.ceil(total / limit),
      };
    }

    return await Post.find().populate('author', 'name email').sort({ createdAt: -1 });
  }

  async getPostById(id: string): Promise<IPost | null> {
    const post = await Post.findById(id).populate('author', 'name email');
    
    if (!post) {
      const error: any = new Error('Post não encontrado');
      error.statusCode = 404;
      throw error;
    }

    return post;
  }

  async getPostsByUser(userId: string, options?: PaginationOptions): Promise<PaginatedPosts | IPost[]> {
    if (options) {
      const { page, limit } = options;
      const skip = (page - 1) * limit;

      const [posts, total] = await Promise.all([
        Post.find({ author: userId })
          .populate('author', 'name email')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit),
        Post.countDocuments({ author: userId }),
      ]);

      return {
        posts,
        total,
        page,
        totalPages: Math.ceil(total / limit),
      };
    }

    return await Post.find({ author: userId })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
  }

  async updatePost(id: string, postData: UpdatePostData, userId: string): Promise<IPost> {
    const post = await Post.findById(id);

    if (!post) {
      const error: any = new Error('Post não encontrado');
      error.statusCode = 404;
      throw error;
    }

    // Verificar se o usuário é o autor do post
    if (post.author.toString() !== userId) {
      const error: any = new Error('Você não tem permissão para editar este post');
      error.statusCode = 403;
      throw error;
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { ...postData },
      { new: true, runValidators: true }
    ).populate('author', 'name email');

    return updatedPost!;
  }

  async deletePost(id: string, userId: string): Promise<void> {
    const post = await Post.findById(id);

    if (!post) {
      const error: any = new Error('Post não encontrado');
      error.statusCode = 404;
      throw error;
    }

    // Verificar se o usuário é o autor do post
    if (post.author.toString() !== userId) {
      const error: any = new Error('Você não tem permissão para deletar este post');
      error.statusCode = 403;
      throw error;
    }

    await Post.findByIdAndDelete(id);
  }
}
