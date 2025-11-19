# 🔐 Como Criar Novo Usuário / Dashboard

## ✅ Solução Simples

Agora você pode criar novos usuários (dashboards) com **apenas 3 informações**:
- 👤 Nome
- 📧 Email  
- 🔒 Senha

## 🚀 Como Usar

### Comando Único:
```bash
npm run usuario:criar
```

### O script vai perguntar:
1. **Nome completo** - Ex: "João Silva"
2. **Email** - Ex: "joao@empresa.com"
3. **Senha** - Mínimo 6 caracteres

### Exemplo de uso:
```bash
$ npm run usuario:criar

╔═══════════════════════════════════════════════════════════╗
║        🔐 CRIAR NOVO USUÁRIO / DASHBOARD                 ║
╚═══════════════════════════════════════════════════════════╝

👤 Nome completo: João Silva
📧 Email: joao@empresa.com
🔒 Senha: minhasenha123

✅ Usuário criado com sucesso!

╔═══════════════════════════════════════════════════════════╗
║              🔐 CREDENCIAIS DE ACESSO                    ║
╚═══════════════════════════════════════════════════════════╝
   📧 Email: joao@empresa.com
   🔒 Senha: minhasenha123

💡 Use estas credenciais para fazer login na aplicação.

❓ Deseja criar outro usuário? (s/n): n

👋 Concluído! Até logo.
```

## ✨ O que acontece automaticamente:

1. ✅ Senha é criptografada com bcrypt
2. ✅ Usuário é criado no banco de dados
3. ✅ Dashboard/Cliente é criado automaticamente
4. ✅ Tenant ID único é gerado
5. ✅ Credenciais prontas para login

## 🔐 Fazer Login

Depois de criar o usuário:
1. Abra a aplicação: `http://localhost:5000` (ou sua URL)
2. Use o email e senha que você criou
3. ✅ Pronto! Acesso completo ao dashboard

## 📊 Estrutura Criada

Para cada usuário, o sistema cria:
- **Usuário** (tabela `users`)
  - ID único
  - Email
  - Senha criptografada
  - Nome
  - Role (padrão: admin)
  
- **Cliente/Empresa** (tabela `clients`)
  - Dashboard próprio
  - Configurações isoladas
  - Plano: Pro

- **Tenant ID** único
  - Dados completamente isolados
  - Multi-tenant seguro

## ❓ Perguntas Frequentes

### Como criar múltiplos usuários?
Execute o comando várias vezes, ou responda "s" quando perguntado se quer criar outro.

### A senha é segura?
Sim! Usamos bcrypt (10 rounds) - padrão da indústria.

### Posso mudar a senha depois?
Sim, você pode criar um script similar ou usar a interface web (se disponível).

### E se eu esquecer a senha?
Execute o script novamente com o mesmo email (vai dar erro de duplicado). Você precisará criar um script de reset ou usar o banco diretamente.

### Como ver os usuários criados?
```bash
npx tsx -e "import { db } from './server/db'; import { users } from './shared/db-schema'; const result = await db.select({ id: users.id, email: users.email, name: users.name }).from(users); console.table(result);"
```

## 🔧 Tecnicamente

- **Tabela**: `users` no PostgreSQL
- **Hash**: bcrypt com salt de 10 rounds
- **IDs**: nanoid para usuários, clientes e tenants
- **Autenticação**: JWT com validade de 24h

---

**Simples assim! 🎉**  
Apenas: `npm run usuario:criar` → Nome, Email, Senha → Pronto!
