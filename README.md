# ExecutiveAI Pro - Business Management SaaS Platform

[![Replit](https://replit.com/badge/github)](https://replit.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🎯 Preservação 100% - ZERO Créditos Gastos

**Novo sistema automático!** Restaura TUDO em 1 comando, sem gastar créditos.

---

## ⚡ INÍCIO ULTRA RÁPIDO

### 📥 Importando do GitHub (3 passos):
```bash
# 1. Restaurar configurações
bash import-rapido.sh

# 2. Verificar secrets críticos (IMPORTANTE!)
npm run check:secrets

# 3. Configurar secrets faltantes (se houver)
# Abra Secrets (🔒) e adicione as credenciais necessárias
# Consulte: CHECKLIST_SECRETS_CRITICOS.md
```
**Restaura automaticamente:** Supabase, Redis, Evolution API, 7 Etiquetas WhatsApp, App Settings  
**⚠️ ATENÇÃO:** Alguns secrets críticos (DataCorp, Supabase Master) precisam ser configurados manualmente!  
**Tempo:** 2-5 minutos | **Créditos:** ZERO ✅

### 📤 Exportando para GitHub (1 comando):
```bash
bash export-rapido.sh "Sua mensagem"
```
**Faz backup e push automático**  
**Tempo:** 30 segundos | **Créditos:** ZERO ✅

---

## 📖 Documentação

- **[README_SIMPLES.md](README_SIMPLES.md)** ⭐ - Guia completo sem gastar créditos
- **[GUIA_RAPIDO_SEM_CREDITOS.md](GUIA_RAPIDO_SEM_CREDITOS.md)** - Detalhes do sistema

---

## 🔧 Comandos Manuais (opcional)

### Primeira Importação:
```bash
npm install --legacy-peer-deps
npm run db:push
npm run restore:config  # ⭐ Restaura TUDO
npm run dev
```

### Antes de Exportar:
```bash
npm run backup:config
git add data/config-backup.json
git commit -m "Backup"
git push
```

---

## 📚 DOCUMENTAÇÃO ESSENCIAL

| Documento | Descrição |
|-----------|-----------|
| **[CHECKLIST_SECRETS_CRITICOS.md](CHECKLIST_SECRETS_CRITICOS.md)** ⭐🔴 | **Secrets críticos após importação** - **LEIA PRIMEIRO** |
| **[GUIA_PRESERVACAO_100_PORCENTO.md](GUIA_PRESERVACAO_100_PORCENTO.md)** ⭐ | Guia completo de preservação |
| **[IMPORT_COMPLETO.md](IMPORT_COMPLETO.md)** | Guia de 3 passos para importação |
| **[CHECKLIST_POS_IMPORTACAO.md](CHECKLIST_POS_IMPORTACAO.md)** | Checklist detalhado passo a passo |
| **[SECRETS_TEMPLATE.env](SECRETS_TEMPLATE.env)** | Template com todos os secrets necessários |
| **[README_IMPORTACAO.md](README_IMPORTACAO.md)** | README sobre sistema de importação |
| **[replit.md](replit.md)** | Estado atual do projeto |

---

## 🎯 O Que Este Sistema Preserva

✅ **7 Etiquetas WhatsApp** (cores, nomes, configurações)  
✅ **Credenciais Supabase** (URL + Anon Key)  
✅ **Credenciais Evolution API** (URL + Key + Instance)  
✅ **Configurações do Sistema** (app settings)

---

## 🔧 Scripts Principais

```bash
# Backup & Restore
npm run backup:config       # Criar backup completo
npm run restore:config      # Restaurar do backup
npm run validate:config     # Validar sistema
npm run check:secrets       # Verificar secrets críticos (IMPORTANTE!)

# Development
npm run dev                 # Servidor desenvolvimento (porta 5000)
npm run build               # Build produção
npm start                   # Servidor produção

# Database
npm run db:push             # Sincronizar schema PostgreSQL

# WhatsApp & Supabase
npm run whatsapp:health     # Status WhatsApp
npm run supabase:sync       # Sincronizar credenciais
```

---

## 🏗️ Arquitetura

### Frontend
- **React 18** + TypeScript + Vite
- **Tailwind CSS** + Radix UI + Shadcn/ui
- **React Query** (TanStack) para data fetching
- **React Router DOM** + Wouter para routing
- PWA com Push Notifications

### Backend
- **Express.js** + TypeScript
- **PostgreSQL** (Replit built-in) + Drizzle ORM
- **JWT** + Session-based auth
- Multi-tenant architecture
- Background job queues
- Rate limiting

### Integrações (Opcionais)
- **Supabase** - Forms & Workspace sync
- **Evolution API** - WhatsApp Business
- **Google Calendar** - Calendar sync
- **Pluggy** - Brazilian banking (200+ banks)
- **Redis** - Caching (Upstash recommended)
- **Sentry** - Error monitoring
- **Resend** - Email delivery

---

## 📊 Estrutura do Projeto

```
ExecutiveAI Pro/
├── src/                          # Frontend React
│   ├── components/              # Componentes UI
│   ├── pages/                   # Páginas principais
│   ├── lib/                     # Utilities & configs
│   └── hooks/                   # React hooks
├── server/                       # Backend Express
│   ├── routes/                  # API routes
│   ├── lib/                     # Backend utilities
│   ├── middleware/              # Express middleware
│   └── services/                # Business logic
├── shared/                       # Código compartilhado
│   └── db-schema.ts             # Schema PostgreSQL
├── scripts/                      # Scripts utilitários
│   ├── backup-config.ts         # ⭐ Backup automático
│   ├── restore-config.ts        # ⭐ Restore automático
│   └── validate-config.ts       # ⭐ Validação
├── data/                         # Backups
│   └── config-backup.json       # ⭐ BACKUP PRINCIPAL
└── docs/                         # Documentação completa
```

---

## 🔐 Configuração de Secrets

### 🔴 CRÍTICOS (obrigatórios após importação):

#### DataCorp - Consulta de CPF
- `TOKEN_ID` - ID do token DataCorp
- `CHAVE_TOKEN` - Chave do token DataCorp
- `ENCRYPTION_KEY` - Chave de criptografia (gerar: `openssl rand -hex 32`)

#### Supabase Master - Dados do Consultor
- `VITE_SUPABASE_MASTER_URL` - URL do Supabase Master
- `VITE_SUPABASE_MASTER_ANON_KEY` - Chave anônima Master
- `SUPABASE_MASTER_URL` - URL do Supabase Master (backend)
- `SUPABASE_MASTER_SERVICE_ROLE_KEY` - Chave de serviço Master

**📋 Checklist completo:** Consulte [CHECKLIST_SECRETS_CRITICOS.md](CHECKLIST_SECRETS_CRITICOS.md)

### Auto-configurados pelo Replit:
- `SESSION_SECRET` - Sessões
- `DATABASE_URL` - PostgreSQL
- `JWT_SECRET` - Auto-gerado se não existir

### Opcionais (configurar via UI em `/configuracoes`):
- Supabase (URL + Anon Key) - Para formulários
- Evolution API (URL + Key + Instance)
- Redis (URL + Token)
- Sentry (DSN)
- Resend (API Key)

---

## 🎓 Como Funciona a Preservação

### Sistema de 2 Camadas:

#### 1. Seed Automático (Camada 1)
- Sempre cria as 7 labels padrão no startup
- Funciona mesmo sem backup
- Arquivo: `server/lib/databaseSeed.ts`

#### 2. Backup/Restore Manual (Camada 2)
- Preserva customizações e integrações
- Comandos: `npm run backup:config` / `restore:config`
- Arquivo: `data/config-backup.json`

**Resultado:** Dupla garantia de preservação!

---

## ✅ Validação

Após setup ou importação, valide:
```bash
npm run validate:config
```

Deve mostrar:
```
✅ VALIDAÇÃO CONCLUÍDA - Tudo OK!
📊 7 labels WhatsApp encontradas
🔐 Supabase configurado
📱 Evolution API configurada
```

---

## 🚀 Features Principais

- 📊 **Executive Dashboard** - Métricas em tempo real
- 💬 **WhatsApp Business** - Integração via Evolution API
- 📝 **Workspace** - Editor estilo Notion com databases
- 👥 **CRM** - Gestão completa de clientes
- 📋 **Formulários** - Sistema de forms com sync Supabase
- 📅 **Calendário** - Sync com Google Calendar
- 🏦 **Banking** - Integração com +200 bancos (Pluggy)
- 🔐 **Auth Biométrica** - WebAuthn / Passkeys
- 📱 **PWA** - Instalável com push notifications
- 🏷️ **Auto-tagging** - Etiquetas automáticas WhatsApp

---

## 📊 Sistema de Etiquetas WhatsApp

7 Etiquetas Automáticas:
1. **Contato inicial** (Cinza) - `not_sent`
2. **Formulário incompleto** (Amarelo) - `incomplete`
3. **Aprovado formulário** (Verde) - `approved`
4. **Reprovado formulário** (Vermelho) - `rejected`
5. **Marcação reunião pendente** (Laranja) - `meeting_pending`
6. **Marcação reunião completo** (Azul) - `meeting_completed`
7. **Consultor** (Roxo) - `consultor`

Badges coloridas aparecem automaticamente nos contatos do WhatsApp conforme status dos formulários.

---

## 🛠️ Desenvolvimento

### Requisitos:
- Node.js 20+
- PostgreSQL (fornecido pelo Replit)

### Setup Local:
```bash
# Instalar dependências
npm install --legacy-peer-deps

# Configurar .env (Replit Secrets)
JWT_SECRET=<gerar-com-openssl>

# Sincronizar banco
npm run db:push

# Iniciar dev server
npm run dev

# Build produção
npm run build
```

---

## 🚢 Deploy

### Replit Deployment:
- **Tipo:** Autoscale (stateless)
- **Build:** `npm run build`
- **Run:** `npm start`
- **Port:** 5000

Deploy automático via Replit Deploy configurado.

---

## 🆘 Troubleshooting

### Labels não aparecem?
```bash
npm run restore:config
npm run dev
```

### Supabase não conecta?
- Configure em `/configuracoes` → Supabase
- Teste: `npm run supabase:test`

### Backup não existe?
```bash
# Projeto antigo:
npm run backup:config
git push

# Projeto novo:
git pull
npm run restore:config
```

---

## 📞 Suporte

Consulte a documentação:
- **[GUIA_PRESERVACAO_100_PORCENTO.md](GUIA_PRESERVACAO_100_PORCENTO.md)** - Preservação completa
- **[CHECKLIST_POS_IMPORTACAO.md](CHECKLIST_POS_IMPORTACAO.md)** - Checklist import
- **[replit.md](replit.md)** - Estado do projeto

---

## 📄 Licença

MIT License - Veja [LICENSE](LICENSE) para detalhes

---

## 👥 Desenvolvido Por

ExecutiveAI Pro Team

---

## 🎯 Última Atualização

**Data:** 16/11/2025  
**Versão:** 2.0  
**Status:** ✅ Sistema de preservação 100% operacional

**🎉 Nunca mais perca configurações em importações do GitHub!**
