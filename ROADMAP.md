# Roadmap do Projeto: Hackeando o Sistema

Este documento acompanha o estado de desenvolvimento do aplicativo, dividindo o progresso em fases.

## Funcionalidades Concluídas (✅)
- ✅ Autenticação (Login / Cadastro via JWT).
- ✅ Onboarding de perfil do estudante (Idade, Cidade, Objetivos, Desafios, Socioeconômico).
- ✅ Dashboard integrado ao backend com dados dinâmicos do usuário.
- ✅ Radar de Oportunidades conectado à API (Busca, Filtros, Modalidade, etc).
- ✅ Sistema persistente de Favoritos (Oportunidades Salvas).
- ✅ Página de Detalhes da Oportunidade.
- ✅ Gamificação Core (Cálculo de nível via acúmulo de pontos).
- ✅ Sistema de Missões (Acompanhamento de checklist, conclusão e resgate de recompensas).
- ✅ Banco de Dados robusto estruturado em Prisma PostgreSQL.
- ✅ Tratamento de Erros de rede e estados de Loading.

- ✅ **Fase 5: Mapa de Referências (Role Models)**: Exibição de pessoas reais que hackearam o sistema, integrada de ponta-a-ponta via API e React Query, sem mocks.

- ✅ **Fase 6: Descomplicador de Burocracias**: Artigos e guias passo-a-passo (ENEM, SISU, FIES) persistidos no banco de dados com salvamento de leitura e busca dinâmica em tempo real.

## Pendentes (⏳)
- ⏳ **Fase 7: Módulos de Cultura & Inspiração / Meu Equilíbrio**: Integração dos recursos de bem-estar emocional e cultural ao banco de dados.
- ⏳ **Fase 8: Painel Administrativo**: Telas CRUD completas para os administradores inserirem oportunidades, missões, referências e novos conteúdos.
- ⏳ **Indicadores no Perfil**: Gráficos reais baseados na evolução e capital social do estudante.

## Melhorias Futuras
- Testes automatizados (E2E e Unitários).
- Acessibilidade e aprimoramentos de UI em telas menores.
- Sistema de notificações push.
