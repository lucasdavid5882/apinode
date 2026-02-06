import { Router } from 'express';
import { PostController } from '../controllers/postController';
import { validate } from '../middleware/validate';
import { authenticateToken } from '../middleware/auth';
import {
  createPostSchema,
  updatePostSchema,
  getPostSchema,
  deletePostSchema,
  getUserPostsSchema,
} from '../validations/postValidation';

const router = Router();
const postController = new PostController();

/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: Listar todos os posts
 *     tags: [Posts]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Número da página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Itens por página
 *     responses:
 *       200:
 *         description: Lista de posts
 */
router.get('/', postController.getAllPosts.bind(postController));

/**
 * @swagger
 * /api/posts/{id}:
 *   get:
 *     summary: Buscar post por ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Post encontrado
 *       404:
 *         description: Post não encontrado
 */
router.get(
  '/:id',
  validate(getPostSchema),
  postController.getPostById.bind(postController)
);

/**
 * @swagger
 * /api/posts/user/{userId}:
 *   get:
 *     summary: Listar posts de um usuário
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Número da página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Itens por página
 *     responses:
 *       200:
 *         description: Lista de posts do usuário
 */
router.get(
  '/user/:userId',
  validate(getUserPostsSchema),
  postController.getPostsByUser.bind(postController)
);

/**
 * @swagger
 * /api/posts:
 *   post:
 *     summary: Criar um novo post
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: Meu primeiro post
 *               content:
 *                 type: string
 *                 example: Este é o conteúdo do meu post
 *     responses:
 *       201:
 *         description: Post criado com sucesso
 *       400:
 *         description: Erro de validação
 *       401:
 *         description: Não autenticado
 */
router.post(
  '/',
  authenticateToken,
  validate(createPostSchema),
  postController.createPost.bind(postController)
);

/**
 * @swagger
 * /api/posts/{id}:
 *   put:
 *     summary: Atualizar post
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Post atualizado com sucesso
 *       403:
 *         description: Sem permissão para editar este post
 *       404:
 *         description: Post não encontrado
 *       401:
 *         description: Não autenticado
 */
router.put(
  '/:id',
  authenticateToken,
  validate(updatePostSchema),
  postController.updatePost.bind(postController)
);

/**
 * @swagger
 * /api/posts/{id}:
 *   patch:
 *     summary: Atualizar post (parcial)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Post atualizado com sucesso
 *       403:
 *         description: Sem permissão para editar este post
 *       404:
 *         description: Post não encontrado
 *       401:
 *         description: Não autenticado
 */
router.patch(
  '/:id',
  authenticateToken,
  validate(updatePostSchema),
  postController.updatePost.bind(postController)
);

/**
 * @swagger
 * /api/posts/{id}:
 *   delete:
 *     summary: Deletar post
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Post deletado com sucesso
 *       403:
 *         description: Sem permissão para deletar este post
 *       404:
 *         description: Post não encontrado
 *       401:
 *         description: Não autenticado
 */
router.delete(
  '/:id',
  authenticateToken,
  validate(deletePostSchema),
  postController.deletePost.bind(postController)
);

export default router;
