# API REST - Node.js + TypeScript + Express + MongoDB

API REST completa desenvolvida com Node.js, TypeScript, Express e MongoDB, implementando CRUD de usuários e posts com autenticação JWT e validação de dados.

## Funcionalidades

- CRUD completo de Usuários
- CRUD completo de Posts
- Autenticação JWT
- Validação de dados com Zod
- Documentação Swagger
- Tratamento de erros
- Variáveis de ambiente
- Estrutura organizada em camadas (Routes, Controllers, Services, Models)
- Boas práticas de código

## Pré-requisitos

- Node.js (versão 18 ou superior)
- MongoDB (local ou MongoDB Atlas) Para testar o projeto utilizei na cloud
- npm ou yarn

## Instalação

1. Clone o repositório ou navegue até a pasta do projeto:
```bash
cd apinode
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:

   **Windows (PowerShell ou CMD):**
   ```bash
   copy .env.example .env
   ```

   **Linux / macOS / Git Bash:**
   ```bash
   cp .env.example .env
   ```

4. Edite o arquivo `.env` com suas configurações:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/apinode
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
```

## 🏃 Como executar

### Modo desenvolvimento (com hot reload):
```bash
npm run dev
```

### Modo produção:
```bash
npm run build
npm start
```

O servidor estará rodando em `http://localhost:3000`

## Documentação da API

Acesse a documentação Swagger em: `http://localhost:3000/api-docs`

## Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. Para acessar rotas protegidas, você precisa:

1. Registrar um usuário ou fazer login em `/api/auth/register` ou `/api/auth/login`
2. Obter o token JWT da resposta
3. Incluir o token no header das requisições: `Authorization: Bearer <token>`
   Se estiver testando no Swagger utilizar a opção de autorização no canto superior direito

### Exemplo de registro:
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

### Exemplo de login:
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "password": "senha123"
}
```

## Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Fazer login

### Usuários (requer autenticação)
- `GET /api/users` - Listar todos os usuários
- `GET /api/users/:id` - Buscar usuário por ID
- `POST /api/users` - Criar usuário
- `PUT /api/users/:id` - Atualizar usuário (completo)
- `PATCH /api/users/:id` - Atualizar usuário (parcial)
- `DELETE /api/users/:id` - Deletar usuário

### Posts
- `GET /api/posts` - Listar todos os posts (com paginação opcional)
- `GET /api/posts/:id` - Buscar post por ID
- `GET /api/posts/user/:userId` - Listar posts de um usuário (com paginação opcional)
- `POST /api/posts` - Criar post (requer autenticação)
- `PUT /api/posts/:id` - Atualizar post (requer autenticação, apenas autor)
- `PATCH /api/posts/:id` - Atualizar post parcialmente (requer autenticação, apenas autor)
- `DELETE /api/posts/:id` - Deletar post (requer autenticação, apenas autor)

### Paginação
Para endpoints de listagem, você pode usar query parameters:
- `?page=1` - Número da página (padrão: 1)
- `?limit=10` - Itens por página (padrão: 10)

Exemplo: `GET /api/posts?page=1&limit=20`

## Segurança

- Senhas são hasheadas com bcrypt antes de serem armazenadas
- Tokens JWT com expiração configurável
- Validação de dados de entrada com Zod
- Verificação de autorização para edição/deleção de posts