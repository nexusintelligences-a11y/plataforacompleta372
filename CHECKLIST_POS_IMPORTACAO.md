# ✅ CHECKLIST PÓS-IMPORTAÇÃO - ExecutiveAI Pro

**🎯 Use este checklist TODA VEZ que importar o projeto do GitHub para garantir 100% de funcionalidade**

---

## 📋 FASE 1: Instalação Básica (Obrigatório)

### 1.1 Instalar Dependências
```bash
npm install --legacy-peer-deps
```
- [ ] Comando executado sem erros
- [ ] 883 pacotes instalados
- [ ] Sem erros de peer dependencies

### 1.2 Configurar Secrets Obrigatórios
No Replit → Secrets (🔒), adicionar:

- [ ] **JWT_SECRET** (Obrigatório)
  - Gerar: `openssl rand -base64 32`
  - Ou usar qualquer string aleatória longa (32+ caracteres)

- [ ] **SESSION_SECRET** (Auto-configurado pelo Replit)
  - Verificar se existe: `echo $SESSION_SECRET`
  - Se não existir, será auto-gerado

- [ ] **DATABASE_URL** (Auto-configurado pelo Replit)
  - Verificar: `echo $DATABASE_URL`
  - Deve apontar para PostgreSQL do Replit

### 1.3 Sincronizar Schema do Banco
```bash
npm run db:push
```
- [ ] Comando executado com sucesso
- [ ] Schema sincronizado
- [ ] 45 tabelas criadas no PostgreSQL

### 1.4 ⭐ **RESTAURAR CONFIGURAÇÕES** (SE TIVER BACKUP)
```bash
npm run restore:config
```
**O que isso faz:**
- Restaura as 7 etiquetas WhatsApp
- Restaura credenciais Supabase (se existirem no backup)
- Restaura credenciais Evolution API (se existirem no backup)
- Restaura configurações do sistema

**Resultado esperado:**
- [ ] ✅ `Restore completo!`
- [ ] ✅ `Total de itens restaurados: X`

**Se não tiver backup:** O sistema criará as 7 labels automaticamente no próximo passo.

---

## 📋 FASE 2: Validação do Sistema de Etiquetas (Automático)

### 2.1 Iniciar Servidor
```bash
npm run dev
```

### 2.2 Verificar Logs de Startup
Procurar nos logs do console:

- [ ] ✅ `[SEED] Inicializando banco de dados...`
- [ ] ✅ `[SEED] Verificando labels do sistema...`
- [ ] ✅ `[SEED] 7 labels padrão criadas com sucesso!`
- [ ] ✅ `Background job queues initialized`
- [ ] ✅ `Automation manager started`
- [ ] ✅ `serving on port 5000`

### 2.3 Validar Etiquetas via API
```bash
curl http://localhost:5000/api/whatsapp-complete/labels
```
**Resultado esperado:**
- [ ] Status 200 OK
- [ ] JSON com array de 5 labels
- [ ] Labels: Contato inicial, Formulário incompleto, Aprovado, Reprovado, Consultor

---

## 📋 FASE 3: Configuração Opcional - Supabase (Para Sincronizar Formulários)

### 3.1 Opção A: Via Replit Secrets (Recomendado para primeiro setup)
No Replit → Secrets (🔒), adicionar:

- [ ] **REACT_APP_SUPABASE_URL**
  - Exemplo: `https://axrvyrpefpntacuibyds.supabase.co`
  
- [ ] **REACT_APP_SUPABASE_ANON_KEY**
  - Exemplo: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 3.2 Opção B: Via UI (Recomendado para reconfigurações)
- [ ] Login no sistema: http://localhost:5000/login
- [ ] Navegar para: `/configuracoes`
- [ ] Seção "Supabase" → Inserir URL e Anon Key
- [ ] Clicar em "Salvar Configurações"
- [ ] Mensagem de sucesso exibida

### 3.3 Validar Conexão Supabase
```bash
# Teste de conexão
curl -X POST http://localhost:5000/api/credentials/test/supabase \
  -H "Content-Type: application/json" \
  -d '{"url":"https://seu-projeto.supabase.co","anonKey":"sua-chave"}'
```
- [ ] Status 200 OK
- [ ] `"success": true`
- [ ] `"message": "Conexão com Supabase bem-sucedida"`

### 3.4 Sincronizar Formulários Existentes (Se houver dados no Supabase)
```bash
curl -X POST http://localhost:5000/api/whatsapp-complete/sync-from-supabase
```
**Resultado esperado:**
- [ ] Status 200 OK
- [ ] `"synced": X` (número de leads sincronizados)
- [ ] `"errors": 0`

### 3.5 Verificar Leads Sincronizados
```bash
curl http://localhost:5000/api/leads/whatsapp-status
```
- [ ] Status 200 OK
- [ ] Array de leads com etiquetas coloridas
- [ ] Cada lead tem `label.nome` e `label.cor`

---

## 📋 FASE 4: Configuração Opcional - WhatsApp (Para Exibir Etiquetas)

### 4.1 Configurar Evolution API
Via UI: `/configuracoes` → Seção "Evolution API"

- [ ] **Evolution API URL**
  - Exemplo: `https://api.evolution.com.br`
  
- [ ] **Evolution API Key**
  - Sua chave de autenticação
  
- [ ] **Instance Name**
  - Nome da sua instância WhatsApp

### 4.2 Verificar Status da Conexão
```bash
curl http://localhost:5000/api/evolution/status
```
- [ ] Status 200 OK
- [ ] `"state": "open"` (WhatsApp conectado)
- [ ] `"profile": "Seu Nome"` (nome do perfil)

### 4.3 Testar Exibição de Etiquetas
- [ ] Acessar: http://localhost:5000/whatsapp
- [ ] Conversas carregam corretamente
- [ ] Badges coloridas aparecem ao lado dos contatos
- [ ] Cores corretas: Verde (aprovado), Vermelho (reprovado), etc.

---

## 📋 FASE 5: Validação Final do Sistema

### 5.1 Testar Login
- [ ] Acessar: http://localhost:5000/login
- [ ] Login funciona (email: admin@example.com ou configurado)
- [ ] Redireciona para `/dashboard`

### 5.2 Testar Dashboard
- [ ] Dashboard carrega sem erros
- [ ] Métricas exibidas
- [ ] Gráficos renderizam

### 5.3 Testar Navegação Principal
- [ ] `/dashboard` - Dashboard executivo
- [ ] `/workspace` - Workspace estilo Notion
- [ ] `/clientes` - Gestão de clientes
- [ ] `/whatsapp` - WhatsApp Business
- [ ] `/formulario/admin/formularios` - Plataforma de formulários
- [ ] `/configuracoes` - Configurações

### 5.4 Verificar Console do Navegador
- [ ] Sem erros críticos (F12 → Console)
- [ ] Apenas warnings aceitáveis (Service Worker, autocomplete)

---

## 📋 FASE 6: Configuração de Deployment (Antes de Publicar)

### 6.1 Verificar Configuração de Deploy
- [ ] Replit → Deploy
- [ ] Tipo: **VM** (servidor persistente)
- [ ] Build command: `npm run build`
- [ ] Run command: `npm start`
- [ ] Port: 5000

### 6.2 Testar Build Local (Opcional)
```bash
npm run build
```
- [ ] Build completo sem erros
- [ ] Pasta `dist/` criada
- [ ] Bundles JavaScript gerados

### 6.3 Trocar Secrets de Produção
⚠️ **IMPORTANTE:** Antes de publicar, trocar:

- [ ] **JWT_SECRET** → Gerar novo secret seguro
- [ ] **SESSION_SECRET** → Gerar novo secret seguro
- [ ] Verificar que senhas de admin foram alteradas

---

## 🎯 VALIDAÇÃO FINAL - Sistema 100% Operacional

### ✅ Sistema Básico Funcionando:
- [ ] Servidor rodando na porta 5000
- [ ] 7 etiquetas WhatsApp criadas automaticamente
- [ ] Login funciona
- [ ] Dashboard carrega
- [ ] Navegação entre páginas OK

### ✅ Sistema de Etiquetas Funcionando:
- [ ] Labels disponíveis via API
- [ ] Sincronização automática iniciada (polling 2 min)
- [ ] (Se Supabase configurado) Form submissions sincronizadas
- [ ] (Se Supabase configurado) Leads com etiquetas coloridas
- [ ] (Se WhatsApp configurado) Badges exibidas corretamente

### ✅ Integrações Opcionais Configuradas:
- [ ] Supabase conectado e sincronizando
- [ ] Evolution API conectada
- [ ] Redis configurado (opcional)
- [ ] Sentry configurado (opcional)

---

## 🆘 TROUBLESHOOTING COMUM

### Problema: Etiquetas não criadas
**Solução:** Verificar logs do console, deve mostrar "7 labels criadas"
```bash
# Forçar recriação (apenas se necessário)
npm run db:push --force
npm run dev
```

### Problema: Supabase não conecta
**Solução:** Verificar credenciais e testar conexão
```bash
curl http://localhost:5000/api/config/supabase
```

### Problema: WhatsApp não exibe badges
**Causas possíveis:**
1. Supabase não configurado → Sem leads sincronizados
2. Evolution API não configurada → Sem acesso ao WhatsApp
3. Formulários não preenchidos → Sem dados para exibir

**Solução:** Seguir Fases 3 e 4 deste checklist

### Problema: Build falha
**Solução:**
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

---

## 📚 DOCUMENTAÇÃO DE REFERÊNCIA

### Documentos importantes:
- **`WHATSAPP_PRESERVACAO_COMPLETA.md`** - Sistema de etiquetas detalhado
- **`WHATSAPP_LABELS_AUTO_SYNC.md`** - Documentação técnica completa
- **`QUICK_START_WHATSAPP_LABELS.md`** - Guia rápido
- **`PRESERVACAO_COMPLETA_ESTADO.md`** - Preservação geral
- **`README.md`** - Guia geral do projeto
- **`replit.md`** - Estado atual e configurações

### Arquivos críticos do código:
```
server/lib/databaseSeed.ts          ⭐ Define as 7 etiquetas
server/index.ts                      🚀 Startup e inicialização
server/formularios/services/leadSync.ts  🏷️ Lógica de atribuição
server/routes/whatsapp-complete.ts   🌐 APIs WhatsApp
shared/db-schema.ts                  💾 Schema do banco
```

---

## ✅ CHECKLIST RESUMIDO (Para Referenciar Rapidamente)

```bash
# 1. Instalar
npm install --legacy-peer-deps

# 2. Configurar Secrets (Replit UI)
JWT_SECRET=<gerar-novo>

# 3. Sincronizar Banco
npm run db:push

# 4. ⭐ Restaurar Configurações (SE TIVER BACKUP)
npm run restore:config

# 5. Iniciar Servidor
npm run dev

# 6. ⭐ Validar Sistema Completo
npm run validate:config

# 7. (Opcional) Configurar Supabase via UI
# Login → /configuracoes → Supabase

# 8. (Opcional) Sincronizar Formulários
curl -X POST http://localhost:5000/api/whatsapp-complete/sync-from-supabase

# ✅ PRONTO! Sistema 100% operacional
```

---

## 🎯 SISTEMA DE PRESERVAÇÃO 100%

### ANTES de exportar do GitHub:
```bash
npm run backup:config
git add data/config-backup.json
git commit -m "Backup configurações"
git push
```

### DEPOIS de importar do GitHub:
```bash
npm install --legacy-peer-deps
npm run db:push
npm run restore:config  # ⭐ Restaura TUDO
npm run dev
npm run validate:config # ✅ Valida TUDO
```

### 📚 Documentação Completa:
- **`GUIA_PRESERVACAO_100_PORCENTO.md`** - Guia completo de preservação
- **`IMPORT_COMPLETO.md`** - Guia rápido de 3 passos
- **`CHECKLIST_POS_IMPORTACAO.md`** - Este arquivo

---

**Última atualização:** 16/11/2025  
**Versão:** 2.0 (com sistema de preservação automático)

**🎯 Este checklist + scripts garantem que NUNCA se perca configurações após importação do GitHub!**

