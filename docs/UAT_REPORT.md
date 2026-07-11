# UAT REPORT - Teste de Aceitação Manual (Fase 11)

## Registros de Impedimentos (Blockers)

### 1. Blocker: Login de Administrador inacessível
- **Problema Encontrado:** Ao tentar acessar o painel administrativo (`/login`), a aplicação retornava o erro: "Credenciais inválidas. Use a conta de demonstração.", bloqueando qualquer login legítimo, incluindo o usuário criado no banco.
- **Causa Raiz:** O componente `AdminLogin.tsx` era um resíduo da fase de "Mock/Protótipo" do frontend. Ele utilizava um `setTimeout` nativo de 800ms para simular carregamento e permitia apenas as credenciais estáticas (*hardcoded*) `admin@hackeandoosistema.com` e `admin123`. A requisição autêntica `POST /api/v1/auth/login` estava sendo completamente ignorada.
- **Correção Aplicada:** O componente foi refatorado. O código obsoleto foi removido e substituído pela importação do hook oficial `useAuth`. O fluxo agora aciona a API e valida se a propriedade `response.user.role === 'ADMIN'`. Em caso afirmativo, libera o acesso ao `/admin/dashboard`; caso contrário, remove o token e exibe erro de permissão. Tratativas de erro 401 e 403 (contas bloqueadas) foram adicionadas na interface.
- **Teste Realizado:** A compilação (`npx tsc --noEmit`) foi atestada sem erros e os termos de mock foram eliminados do código fonte.
