# Caramelando - Backend

API REST para o sistema de adoção de animais Caramelando.

## Tecnologias

- Node.js
- Express.js
- MongoDB com Mongoose
- JWT para autenticação
- bcryptjs para hash de senhas
- express-validator para validação

## Instalação

1. **Instalar dependências:**
```bash
npm install
```

2. **Configurar banco de dados MongoDB:**

### Opção 1: MongoDB Atlas (Recomendado - Gratuito)
1. Acesse [MongoDB Atlas](https://cloud.mongodb.com)
2. Crie uma conta gratuita
3. Clique em "Build a Database" > "M0 Cluster" (gratuito)
4. Escolha provedor (AWS/Google/Azure) e região
5. Crie usuário e senha do banco
6. Em "Network Access", adicione IP `0.0.0.0/0` (permitir todos)
7. Em "Database", clique em "Connect" > "Connect your application"
8. Copie a connection string

### Opção 2: MongoDB Local
1. Baixe e instale [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Inicie o MongoDB:
   - Windows: `mongod` (no terminal)
   - Ou use MongoDB Compass para interface gráfica

3. **Configurar variáveis de ambiente no arquivo `.env`:**
```
PORT=5000
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/caramelando?retryWrites=true&w=majority
JWT_SECRET=sua-chave-secreta-super-segura-aqui
```

4. **Testar conexão com o banco:**
```bash
npm run test-db
```

5. **Popular banco com dados de teste (opcional):**
```bash
npm run seed
```
Isso cria contas de teste que você pode usar no front-end.

6. **Executar o servidor:**
```bash
npm run dev  # desenvolvimento (com nodemon)
# ou
npm start    # produção
```

## Teste da API

### Credenciais de Teste (após rodar `npm run seed`)

**🏢 Instituição:**
- Email: `contato@patinhas.org`
- Senha: `123456`

**👤 Usuário:**
- Email: `ana@email.com`
- Senha: `123456`

### Health Check
- `GET /` - Status da API
- `GET /health` - Status detalhado (banco, uptime)

### Exemplo de fluxo completo:

1. **Testar health check:**
```bash
curl http://localhost:5000/health
```

2. **Fazer login como instituição:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "contato@patinhas.org",
    "senha": "123456"
  }'
```

3. **Listar animais:**
```bash
curl http://localhost:5000/api/animals
```

4. **Criar novo animal (usar token do login):**
```bash
curl -X POST http://localhost:5000/api/animals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "nome": "Buddy",
    "especie": "Cachorro",
    "idadeEstimada": 1,
    "porte": "Pequeno",
    "sexo": "Macho",
    "cidade": "Campo Grande",
    "estado": "MS",
    "descricao": "Filhote super carinhoso"
  }'
```

## Endpoints da API

### Autenticação
- `POST /api/auth/register` - Registrar usuário/instituição
- `POST /api/auth/login` - Fazer login

### Animais
- `GET /api/animals` - Listar animais (com filtros: search, especie, status)
- `GET /api/animals/:id` - Buscar animal por ID
- `GET /api/animals/institution` - Listar animais da instituição logada (requer token)
- `POST /api/animals` - Criar animal (requer token)
- `PUT /api/animals/:id` - Atualizar animal (requer token)

### Usuários
- `PUT /api/users/:id` - Atualizar perfil do usuário (requer token)

### Estatísticas
- `GET /api/stats` - Estatísticas da plataforma

## Validação

A API inclui validação de entrada usando express-validator:
- Emails válidos
- Senhas com mínimo 6 caracteres
- Campos obrigatórios
- Formatos específicos (telefone, CNPJ, etc.)

## Segurança

- Senhas são hasheadas com bcrypt
- Tokens JWT com expiração de 7 dias
- Middleware de autenticação para rotas protegidas
- Validação de entrada para prevenir ataques

## Desenvolvimento

Para desenvolvimento, você pode usar:
```bash
npm run dev  # se configurar nodemon
```

Ou simplesmente:
```bash
node server.js
```

## Teste da API

Use ferramentas como Postman ou Insomnia para testar os endpoints. Exemplo de fluxo:

1. Registrar uma instituição: `POST /api/auth/register`
2. Fazer login: `POST /api/auth/login`
3. Criar um animal: `POST /api/animals` (com token)
4. Listar animais: `GET /api/animals`