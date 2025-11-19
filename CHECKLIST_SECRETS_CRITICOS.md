# ✅ CHECKLIST: Secrets Críticos Após Importação do GitHub

**⚠️ IMPORTANTE: Execute este checklist TODA VEZ que importar o projeto do GitHub!**

Este documento lista os secrets que você **DEVE** configurar após importar do GitHub, mesmo sem histórico de conversa com o agente.

---

## 🎯 Ordem de Execução

### 1️⃣ Primeiro: Restaurar Backup (se disponível)
```bash
npm run restore:config
```

Se o comando acima restaurar os secrets automaticamente, você pode pular as seções 2 e 3. 
Caso contrário, continue para a configuração manual.

---

### 2️⃣ Segundo: Verificar Secrets Críticos
```bash
npm run check:secrets
```

Este comando mostrará quais secrets estão faltando.

---

### 3️⃣ Terceiro: Configurar Secrets Faltantes

Abra o painel de **Secrets** do Replit (ícone 🔒 no menu lateral) e adicione:

#### 🔴 CRÍTICOS - DataCorp (Consulta de CPF)
Estes secrets são **ESSENCIAIS** para a funcionalidade de consulta de CPF.

| Secret | Descrição | Onde Obter |
|--------|-----------|------------|
| `TOKEN_ID` | ID do token DataCorp | Fornecido pela DataCorp no contrato |
| `CHAVE_TOKEN` | Chave do token DataCorp | Fornecido pela DataCorp no contrato |
| `ENCRYPTION_KEY` | Chave de criptografia | Gere com: `openssl rand -hex 32` |

#### 🔴 CRÍTICOS - Supabase Master (Dados do Consultor)
Este é o Supabase MASTER que armazena **TODAS** as informações de consultas de CPF.

| Secret | Descrição | Onde Obter |
|--------|-----------|------------|
| `VITE_SUPABASE_MASTER_URL` | URL do Supabase Master (frontend) | Supabase → Projeto Master → Settings → API → Project URL |
| `VITE_SUPABASE_MASTER_ANON_KEY` | Chave anônima Master (frontend) | Supabase → Projeto Master → Settings → API → anon/public key |
| `SUPABASE_MASTER_URL` | URL do Supabase Master (backend) | Mesmo valor que `VITE_SUPABASE_MASTER_URL` |
| `SUPABASE_MASTER_SERVICE_ROLE_KEY` | Chave de serviço Master (admin) | Supabase → Projeto Master → Settings → API → service_role key |

---

## 📋 Passo a Passo Detalhado

### DataCorp - Como Obter

1. **TOKEN_ID e CHAVE_TOKEN**:
   - Essas credenciais vêm do seu contrato com a DataCorp
   - Entre em contato com o suporte DataCorp se não tiver
   - Ou consulte a documentação do contrato

2. **ENCRYPTION_KEY**:
   ```bash
   # No terminal do Replit, execute:
   openssl rand -hex 32
   ```
   - Copie o resultado e adicione como secret `ENCRYPTION_KEY`

### Supabase Master - Como Obter

1. Acesse: https://app.supabase.com/
2. Faça login na sua conta
3. **Abra o projeto MASTER** (não o projeto de formulários!)
4. Vá em: **Settings** → **API**
5. Copie e adicione aos Secrets do Replit:

| Campo no Supabase | Secret no Replit |
|-------------------|------------------|
| **Project URL** | `VITE_SUPABASE_MASTER_URL` |
| **Project URL** (mesma) | `SUPABASE_MASTER_URL` |
| **anon public** | `VITE_SUPABASE_MASTER_ANON_KEY` |
| **service_role** | `SUPABASE_MASTER_SERVICE_ROLE_KEY` |

⚠️ **ATENÇÃO**: 
- Certifique-se de que está copiando do projeto **MASTER** (consultas de CPF)
- NÃO confunda com o projeto de formulários (se tiver um separado)
- O `service_role` key é sensível - nunca exponha no frontend!

---

## 🔄 Após Configurar Todos os Secrets

1. **Verificar novamente**:
   ```bash
   npm run check:secrets
   ```
   
2. **Reiniciar a aplicação**:
   - Clique em "Stop" no workflow
   - Clique em "Run" para reiniciar
   
3. **Validar funcionamento**:
   - Acesse a aplicação
   - Teste a funcionalidade de consulta de CPF
   - Verifique se não há erros no console

---

## 🆘 Troubleshooting

### ❌ "TOKEN_ID not found"
- Verifique se adicionou o secret exatamente como `TOKEN_ID` (case-sensitive)
- Certifique-se de que reiniciou a aplicação após adicionar
- Consulte sua documentação DataCorp para obter as credenciais

### ❌ "Supabase Master URL not configured"
- Verifique se adicionou TODOS os 4 secrets do Supabase Master
- Certifique-se de que copiou do projeto correto (MASTER, não formulários)
- URLs devem começar com `https://` e terminar com `.supabase.co`

### ❌ "ENCRYPTION_KEY must be at least 32 characters"
- Gere uma nova chave com: `openssl rand -hex 32`
- Use o resultado completo (sem espaços ou quebras de linha)

---

## 📚 Arquivos de Referência

- **SECRETS_TEMPLATE.env** - Template completo com todos os secrets
- **README.md** - Documentação geral do projeto
- **scripts/check-critical-secrets.ts** - Script de verificação automática

---

## ✅ Checklist Final

Marque cada item após completar:

- [ ] Executei `npm run restore:config` (ou confirmei que não existe backup)
- [ ] Executei `npm run check:secrets` para ver o que falta
- [ ] Configurei `TOKEN_ID` no painel de Secrets
- [ ] Configurei `CHAVE_TOKEN` no painel de Secrets  
- [ ] Configurei `ENCRYPTION_KEY` no painel de Secrets
- [ ] Configurei `VITE_SUPABASE_MASTER_URL` no painel de Secrets
- [ ] Configurei `VITE_SUPABASE_MASTER_ANON_KEY` no painel de Secrets
- [ ] Configurei `SUPABASE_MASTER_URL` no painel de Secrets
- [ ] Configurei `SUPABASE_MASTER_SERVICE_ROLE_KEY` no painel de Secrets
- [ ] Reiniciei a aplicação após configurar os secrets
- [ ] Executei `npm run check:secrets` novamente (deve mostrar tudo ✅)
- [ ] Testei a funcionalidade de consulta de CPF

---

**🎉 Parabéns! Se todos os itens acima estão marcados, sua importação está completa!**
