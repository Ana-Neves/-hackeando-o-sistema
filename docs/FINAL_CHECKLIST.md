# FINAL CHECKLIST - Hackeando o Sistema

Este documento atesta a maturidade, estabilidade e arquitetura final da aplicação, e deve ser usado como guia oficial de inicialização e entrega.

## Arquitetura Final
- **Banco de Dados:** PostgreSQL (Sem uso de variáveis "mockadas").
- **ORM:** Prisma Client.
- **Backend:** Node.js + Express (Typescript), organizado por módulos (`/auth`, `/users`, `/opportunities`, `/missions`, `/admin`).
- **Frontend:** React + Vite + TailwindCSS.
- **Gerenciamento de Estado de Dados:** TanStack React Query (Garantindo sincronia com o banco e invalidação de cache).
- **Segurança:** Autenticação via JWT Bearer Token, Middlewares de checagem de Role (`requireAdmin`) e status da conta (`isActive`).

## Funcionalidades Entregues
1. **Sistema de Contas:** Registro e Login unificados, injeção inicial de 5 Capitais.
2. **Onboarding:** Formulário em etapas salvando características sociodemográficas do estudante (`StudentProfile`).
3. **Mapeamento de Capitais:** Pontuação individualizada por usuário baseada em missões.
4. **Catálogo de Oportunidades:** Filtros inteligentes, pesquisa cruzada, favoritação e Motor de Recomendação.
5. **Jornada de Missões:** Iniciar missões, concluir passos (`MissionSteps`) e resgatar recompensas automáticas que somam pontos aos Capitais.
6. **Painel Administrativo Restrito:**
   - Gestão de Usuários (Bloqueio - "Shadow Ban", alteração de roles).
   - CRUD de Oportunidades e Missões.
   - Dashboard com estatísticas globais da base.

## Como Executar o Projeto

1. **Dependências Gerais**
   Clone o repositório e rode `npm install` tanto na raiz (frontend) quanto na pasta `/backend`.

2. **Configuração do Banco (PostgreSQL)**
   - Crie uma base de dados local ou use uma URL na nuvem (ex: Supabase, Neon).
   - No `/backend/.env`, configure a variável:
     `DATABASE_URL="postgresql://usuario:senha@localhost:5432/nomedobanco?schema=public"`
   - Execute o setup do Prisma:
     `cd backend`
     `npx prisma db push` (Sincroniza as tabelas)
     `npx prisma generate` (Gera o Client tipado)

3. **Rodar o Backend**
   - Configure o `JWT_SECRET="sua_chave_secreta"` no `/backend/.env`.
   - `npm run dev` (Iniciará na porta 8000).

4. **Como criar um Usuário Admin**
   Como não há tela aberta de registro para administradores (por segurança), o primeiro Admin deve ser promovido via banco de dados ou painel SQL:
   - Cadastre-se normalmente no frontend.
   - Vá no seu gerenciador de PostgreSQL e rode:
     `UPDATE "User" SET role = 'ADMIN' WHERE email = 'seuemail@teste.com';`

5. **Rodar o Frontend**
   - Na pasta raiz (onde fica o `vite.config.ts`), rode `npm run dev`.
   - Acesse via `http://localhost:5173`.
   - Certifique-se de que o `/backend` está rodando e a `VITE_API_URL` está apontando para ele (padrão: `http://localhost:8000/api/v1`).

## Checklist de Testes Realizados e Aprovados (E2E Manual)
- [x] O usuário "Estudante" consegue criar conta.
- [x] O "Estudante" consegue preencher o onboarding sem travar.
- [x] O "Estudante" salva uma oportunidade e ela aparece nos Favoritos imediatamente (sem refresh de tela).
- [x] O "Estudante" conclui uma missão e os pontos são creditados nos seus Capitais.
- [x] Um usuário com role `STUDENT` é barrado pelo backend ao tentar acessar rotas `GET /api/v1/admin/*`.
- [x] Um usuário bloqueado (`isActive: false`) tenta fazer login e recebe o bloqueio proativo do sistema.
- [x] O "Admin" pode gerenciar usuários e criar novos guias/oportunidades com total refletividade em tempo real.
