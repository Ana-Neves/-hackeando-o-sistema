# Guia de Desenvolvimento - Hackeando o Sistema

Este documento define os padrões e as convenções que devem ser seguidas para qualquer contribuição ao código-fonte do projeto.

## 1. Nomenclatura e Tipagem (TypeScript)

- **Entidades de Domínio:** Devem manter seus nomes estritamente em **inglês**. O schema do banco de dados dita as entidades (`User`, `RoleModel`, `Opportunity`, `CapitalType`, etc).
- **Variáveis, Funções e Classes:** Padrão técnico em inglês (`getUser`, `handleLogin`, `StudentProfileCard`).
- **Comentários de Código e JSDoc:** Todos os novos comentários, documentações de arquivos, explicativos de lógica e descrições de métodos devem ser em **Português**.

## 2. Comentários e Documentação de Código

Foi instaurada uma rigorosa regra de qualidade sobre os comentários no código-fonte:
1. **Nunca documentar o óbvio.** (ex: `// Cria o usuário` em `const user = createUser();` é proibido).
2. O foco dos comentários deve ser:
   - Decisões arquiteturais;
   - Regras de negócio complexas;
   - Motivos que levaram a determinada implementação (o *porquê*, não o *o que*).
3. **Sem código morto ou `// TODO` permanente.** Todo TODO deve ser resolvido imediatamente ou rastreado no gerenciador de tarefas do projeto.
4. Módulos centrais (como controllers e services) possuem cabeçalhos de "Responsabilidade" explicando brevemente o papel do arquivo no ecossistema global.

## 3. Variáveis de Ambiente

O projeto depende de arquivos `.env` estritos para rodar, divididos entre backend e frontend.

### Backend (`/backend/.env`)
```env
# Porta do Servidor Node
PORT=8000

# String de Conexão Prisma para o PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/hackeando?schema=public"

# Segredo de Assinatura de JWT
JWT_SECRET="string-ultra-secreta-para-assinatura"
```

### Frontend (`/.env`)
```env
# URL Base de Consumo da API
VITE_API_URL=http://localhost:8000/api/v1
```
*(Nota: Lembre-se de configurar estas chaves na plataforma de hospedagem durante o deploy, e nunca fazer commit de segredos no repositório).*

## 4. Scripts e Rotinas de Deploy

A aplicação possui um pipeline dividido:
- **Backend:** `npm run dev` para iniciar o Express (com `ts-node-dev`). Em produção, requer `npm run build` seguido de `npm start`. Alterações de schema do banco exigem `npx prisma db push` e `npx prisma generate`.
- **Frontend:** `npm run dev` para subir o servidor Vite em modo HMR. `npm run build` para gerar os estáticos de produção.
