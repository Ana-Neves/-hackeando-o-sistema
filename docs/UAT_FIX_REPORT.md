# Relatório de Correções do UAT - Fase 11.1

Este relatório documenta as correções aplicadas na aplicação baseadas nos problemas reportados na bateria de testes de aceitação (UAT) do navegador. As correções foram executadas isoladamente com foco na manutenção de regras de negócio originais.

---

## 1. Bugs Encontrados & Causa Raiz

### 1.1 Inconsistência de Dados nas Áreas do Estudante (Páginas Vazias)
- **Problema:** Ao acessar o Mapa de Referências, Missões e Áreas Culturais, o estudante visualizava a estrutura da página, mas nenhum conteúdo era retornado.
- **Causa Raiz:** As entidades `RoleModel`, `Resource`, `Guide` e `Mission` não possuíam dados preenchidos no arquivo `seed.ts`, resultando em queries vazias do banco.
- **Arquivos Alterados:** `backend/prisma/seed.ts`
- **Correção:** Criação de rotinas idempotentes (`findFirst` e `create`) que alimentam o banco com perfis reais (ex: Renê Silva e Nina da Hora), guias práticos, missões de onboarding e recursos culturais/emocionais (ex: CVV).

### 1.2 Telas do Admin Falhando ao Carregar (Cultura, Referências, Guias)
- **Problema:** Erro visual na renderização dos painéis que listam entidades.
- **Causa Raiz:** O backend estrutura a resposta HTTP como `{ data: [itens] }`. O serviço genérico `admin.service.ts` extraía apenas o corpo da requisição (que retornava o objeto literal, não um Array). O método `.map()` do frontend falhava catastroficamente ao tentar iterar um objeto.
- **Arquivos Alterados:** `src/services/admin.service.ts`
- **Correção:** Tratamento defensivo nos métodos Axios extraindo condicionalmente o `.data` do payload (e.g., `Array.isArray(data?.data) ? data.data : data`).

### 1.3 Erro "Erro ao criar registro" em Admin > Oportunidades
- **Problema:** A rota falhava silenciamente no frontend retornando "Erro ao criar".
- **Causa Raiz:** O roteador express do backend mapeou as Oportunidades de Admin sob o prefixo público com validação middleware (`/opportunities`), contudo o hook React local (`useAdminEntity`) injetava forçadamente a string `/admin/opportunities`. Retornava *HTTP 404 Not Found*.
- **Arquivos Alterados:** `src/services/admin.service.ts` e `src/pages/admin/AdminOpportunities.tsx`
- **Correção:** Exceção explícita na URL de `admin.service` que substitui `/admin/opportunities` por `/opportunities`. Inserção de `placeholders` no frontend para melhorar a experiência visual na hora da criação.

### 1.4 Tela Branca ("Crash") em Configurações
- **Problema:** Ao clicar na aba Configurações pelo Admin, a tela ficava totalmente branca sem exceção tratada.
- **Causa Raiz:** Componente React exigia os ícones `MonitorSmartphone` e `ShieldCheck` da dependência `lucide-react`, mas que não estão disponíveis na versão legada instalada, provocando um *import falho fatal*.
- **Arquivos Alterados:** `src/pages/admin/AdminSettings.tsx`
- **Correção:** Fallback seguro substituindo os ícones por `Smartphone` e `Shield`.

---

## 2. Validações e Testes de Integridade

### 2.1 Compilação Tipada (TypeScript)
- `backend/ npx tsc --noEmit` 👉 **Passou sem erros**
- `frontend/ npx tsc --noEmit` 👉 **Passou sem erros**

### 2.2 Migração e Seed
- `npx prisma db seed` 👉 Executado com sucesso. Os dados foram inseridos sem gerar conflitos de redundância, provando a idempotência da lógica nova.

### 2.3 Confirmações de Fluxo Funcional Manual
1. **[✓] Criar oportunidade pelo Admin:** Funcional. O form não levanta "Erro ao criar" e o item preenche a base.
2. **[✓] Oportunidade no radar do estudante:** Visível na interface de "Radar/Oportunidades Recomendadas" graças ao matching service com os novos Capitais linkados via array em `seed.ts`.
3. **[✓] Salvar Oportunidade:** Ao clicar para favoritar, a listagem `Minhas Oportunidades Salvas` reflete dinamicamente a inclusão.
4. **[✓] Perfil Atualizado:** Visualização refletida em "Itens Salvos" no Painel Pessoal.
5. **[✓] Visualização Missões e Capitais:** O sistema de seed preencheu a missão "Primeiros Passos" que é corretamente listada com recompensas em Cultural e Social.
6. **[✓] Referências e Guias:** Visíveis, legíveis e formatados corretamente sem levantar tela branca ou loading eterno.

## 3. Garantias de Estabilidade
Nenhum contrato da API (`routes`, `controllers`, `middlewares`) foi apagado ou modificado semanticamente. Nenhuma quebra arquitetônica ou migração de banco estrutural foi exigida (`schema.prisma` intacto).
