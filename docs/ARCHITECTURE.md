# Arquitetura do Hackeando o Sistema

Este documento descreve as diretrizes estruturais e de comunicação do projeto.

## Visão Geral do Sistema

O sistema opera num modelo **Client-Server** moderno utilizando:
- **Frontend:** React (SPA) provido via Vite, estilização modular, estruturado com componentes funcionais.
- **Backend:** API REST em Node.js com Express e tipagem estrita em TypeScript.
- **Banco de Dados:** PostgreSQL relacional.
- **ORM:** Prisma para migrações e persistência type-safe.

## O Papel do PostgreSQL como Única Fonte de Verdade

O software foi ativamente migrado para remover qualquer tipo de "mockData" local.
A regra suprema do projeto é que **o Frontend jamais armazenará o conteúdo das entidades vitais do negócio em variáveis globais permanentes**. Todos os dados (Capitais, Missões, Usuários, Oportunidades, Guias e Modelos) vivem estritamente no PostgreSQL.

## Gerenciamento de Estado (React Query)

O estado remoto (dados advindos do servidor) é delegado exclusivamente ao pacote `@tanstack/react-query`. O `AppContext` (Context API do React) se encarrega apenas de armazenar dados efêmeros da sessão local do usuário, como por exemplo:
- `isAuthenticated` (Se o usuário está logado)
- `isOnboarded` (Se o usuário concluiu as perguntas iniciais)

### Fluxo de Dados Completo (Exemplo CRUD)

Este é o padrão de fluxo de comunicação e invalidação de cache presente no sistema.

```mermaid
graph TD
    A[Componente UI] -->|Aciona mutation| B[React Query Mutation]
    B -->|Chama Service| C[Axios Service (admin.service.ts)]
    C -->|HTTP POST /api/v1/admin/entidade| D[Express Controller]
    D -->|Executa Regra e CRUD| E[Prisma Client]
    E <-->|Queries/Transactions| F[(PostgreSQL)]
    E -->|Retorna Resultado| D
    D -->|201 Created| C
    C -->|Retorna Data| B
    B -->|Sucesso: onInvalidateQueries| G[React Query Cache Invalidation]
    G -->|Dispara re-fetch automático| A
```

## Painel Administrativo

As ferramentas de gestão para curadores e administradores estão isoladas no ecossistema `/admin`. Para maximizar a reutilização, foi criada a infraestrutura `useAdminEntity` em conjunção com as rotas dinâmicas do Node (`users`, `guides`, `capitals`, `resources`, `role-models`).

O Painel obedece ao princípio de **Componentes Genéricos**, onde o frontend define o modelo `AdminUser`, `AdminCapital` entre outros, e envia as mutações para seus respectivos endpoints restritos do Express, garantidos pelo `admin.middleware.ts`.
