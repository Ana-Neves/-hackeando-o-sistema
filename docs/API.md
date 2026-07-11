# Documentação da API REST (Backend)

O backend do Hackeando o Sistema fornece rotas seguras organizadas sob o sufixo `/api/v1`.

## Segurança e Autenticação
A esmagadora maioria das rotas exige um Bearer Token gerado via JWT. O cabeçalho deve ser enviado na requisição:
`Authorization: Bearer <seu_token_jwt>`

Rotas de `/admin/*` implementam uma dupla camada de segurança, exigindo não só o token, mas também checando as permissões (`role`) associadas no PostgreSQL.

## Catálogo de Endpoints Principais

### Autenticação (`/auth`)
- `POST /register`: Cria a fundação da conta de estudante. Internamente orquestra a injeção transacional dos 5 Capitais iniciais a fim de evitar corrupção de base.
- `POST /login`: Concede acesso JWT e previne proativamente o ingresso de usuários bloqueados (`isActive: false`).
- `GET /me`: Recupera o perfil e o mapa de Capitais atualizado da sessão logada.

### Oportunidades (`/opportunities`)
- `GET /`: Listagem dinâmica paginada de vagas, cursos e eventos, controlada por filtros avançados de URL Params (`?category=x&isRemote=true`).
- `GET /recommended`: Motor de recomendação injetado via `matchingService`, responsável por encontrar compatibilidade entre as características sociodemográficas do `StudentProfile` e as demandas explícitas das Oportunidades.
- `POST /:id/save` & `DELETE /:id/save`: Controle de lista pessoal de favoritos.

### Missões e Progressão (`/missions`)
- `GET /`: Lista de missões disponíveis para o usuário engajar.
- `POST /:id/start`: Sinaliza ativamente no banco o início da missão, impedindo a regressão ou a reinscrição em missões previamente completadas.
- `POST /:id/steps/:stepId/complete`: Valida a realização da etapa (Step) individual, consolidando parcialmente o progresso.
- `POST /:id/complete`: Aciona o motor de Recompensas (`mission.rewards`), creditando pontos de Capitais específicos para o Estudante na hora da conclusão oficial, atualizando rankings de progressão em cascata.

### Painel Administrativo (`/admin`)
(Rotas restritas para moderadores e sistema de curadoria).
- `GET /dashboard/stats`: Consolidado gerencial em formato de KPIs (usuários ativos, oportunidades cadastradas).
- `CRUD /users`: Interceptação e gestão restrita de usuários. Habilita o bloqueio e inativação de contas (via `isActive`).
- `CRUD genéricos (/capitals, /guides, /resources)`: Endpoints padronizados para mapeamento completo do Prisma Model subjacente, alimentando as tabelas dinâmicas do frontend.
