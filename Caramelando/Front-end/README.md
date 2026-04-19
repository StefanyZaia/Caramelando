# Caramelando - Front-end

Interface web para o sistema de adoção de animais Caramelando, desenvolvido com React + Vite.

## Tecnologias

- React 18
- Vite
- React Router
- CSS Modules
- ESLint

## Modos de Execução

### 🚀 Modo Mock (Dados Locais)
Perfeito para desenvolvimento rápido sem precisar configurar backend/banco.

**Como usar:**
1. Arquivo `.env` já vem configurado com `VITE_USE_MOCKS=true`
2. Execute: `npm run dev`
3. Todos os dados ficam salvos no `localStorage` do navegador

**Credenciais de teste:**
- **Instituição:** `contato@patinhas.org` / `123456`
- **Usuário:** `ana@email.com` / `123456`

### 🔗 Modo API Real (Backend)
Para produção ou quando quiser usar dados persistentes.

**Como usar:**
1. Configure o backend (veja `../Back-end/README.md`)
2. Edite `.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_USE_MOCKS=false
   ```
3. Execute: `npm run dev`

## Scripts Disponíveis

```bash
npm install          # Instalar dependências
npm run dev          # Iniciar servidor de desenvolvimento
npm run build        # Build para produção
npm run preview      # Preview do build
npm run lint         # Executar ESLint
```

## Estrutura do Projeto

```
src/
├── components/      # Componentes reutilizáveis
│   ├── common/      # Componentes genéricos (Button, Header, etc.)
│   ├── forms/       # Componentes de formulário
│   ├── layout/      # Layout e navegação
│   └── animais/     # Componentes específicos de animais
├── pages/           # Páginas da aplicação
│   ├── publico/     # Páginas públicas
│   ├── instituicao/ # Páginas da instituição
│   └── usuario/     # Páginas do usuário
├── hooks/           # Hooks customizados
├── services/        # Chamadas de API
├── routes/          # Configuração de rotas
├── types/           # Definições de tipos
├── mocks/           # Dados mockados
└── Styles/          # Estilos CSS
```

## Funcionalidades

- ✅ Cadastro e login de usuários/instituições
- ✅ Listagem de animais com filtros
- ✅ Detalhes de animais
- ✅ CRUD de animais (instituições)
- ✅ Perfil de usuário
- ✅ Estatísticas da plataforma
- ✅ Design responsivo

## Desenvolvimento

1. Clone o repositório
2. Instale dependências: `npm install`
3. Configure o modo desejado no `.env`
4. Execute: `npm run dev`
5. Acesse: `http://localhost:5173`

## Integração com Backend

O front-end detecta automaticamente se deve usar mocks ou API real baseado na variável `VITE_USE_MOCKS`. Quando ativado, todos os dados ficam no `localStorage` e simula as respostas da API.
