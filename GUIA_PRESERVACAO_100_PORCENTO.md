# 🎯 GUIA DE PRESERVAÇÃO 100% - ExecutiveAI Pro

## 🚨 LEIA ISTO ANTES DE EXPORTAR/IMPORTAR

Este guia GARANTE que você NUNCA perca configurações ao importar o projeto do GitHub.

---

## ✅ GARANTIA DE PRESERVAÇÃO

Este sistema garante preservação de:
- ✅ **7 Etiquetas WhatsApp** (cores, nomes, status)
- ✅ **Credenciais Supabase** (URL, chaves)
- ✅ **Credenciais Evolution API** (URL, chave, instância)
- ✅ **Configurações do sistema** (app settings)

---

## 📤 ANTES DE EXPORTAR (FAZER BACKUP)

### Passo 1: Fazer Backup das Configurações

```bash
npm run backup:config
```

**O que isso faz:**
- Extrai TODAS as configurações do banco PostgreSQL
- Salva em `data/config-backup.json`
- Inclui: Labels, Supabase, Evolution API, Settings

**Resultado esperado:**
```
✅ Backup completo criado com sucesso!
📁 Arquivo: data/config-backup.json
📊 Total de itens: 15
```

### Passo 2: Commitar o Backup

```bash
git add data/config-backup.json
git add scripts/backup-config.ts
git add scripts/restore-config.ts
git add scripts/validate-config.ts
git add GUIA_PRESERVACAO_100_PORCENTO.md
git commit -m "Backup completo de configurações"
git push
```

**IMPORTANTE:** Este arquivo `data/config-backup.json` é a chave para restaurar tudo!

---

## 📥 DEPOIS DE IMPORTAR (RESTAURAR)

### Checklist de Importação Completo

#### 1️⃣ Instalar Dependências
```bash
npm install --legacy-peer-deps
```
✅ Aguarde: ~60 segundos

#### 2️⃣ Configurar Secret Obrigatório
No Replit → Tools → Secrets:
- **JWT_SECRET**: Gerar com `openssl rand -base64 32` ou usar string aleatória longa

#### 3️⃣ Sincronizar Schema do Banco
```bash
npm run db:push
```
✅ Isso cria todas as 45 tabelas no PostgreSQL

#### 4️⃣ **RESTAURAR CONFIGURAÇÕES** ⭐
```bash
npm run restore:config
```

**O que isso faz:**
- Lê `data/config-backup.json`
- Restaura as 7 etiquetas WhatsApp
- Restaura credenciais Supabase (se existirem)
- Restaura credenciais Evolution API (se existirem)
- Restaura configurações do sistema

**Resultado esperado:**
```
✅ Restore completo!
📊 Total de itens restaurados: 15
```

#### 5️⃣ Iniciar Servidor
```bash
npm run dev
```

**Aguarde ver nos logs:**
```
✅ [SEED] 7 labels padrão criadas com sucesso!
✅ Background job queues initialized
✅ serving on port 5000
```

#### 6️⃣ **VALIDAR CONFIGURAÇÕES** ⭐
```bash
npm run validate:config
```

**Resultado esperado:**
```
✅ VALIDAÇÃO CONCLUÍDA - Tudo OK!
🎉 Sistema configurado corretamente.

📊 1. VALIDANDO WHATSAPP LABELS...
   ✅ 7 labels encontradas
   ✓ Contato inicial (hsl(0, 0%, 70%))
   ✓ Formulário incompleto (hsl(45, 100%, 51%))
   ✓ Aprovado formulário (hsl(142, 76%, 36%))
   ✓ Reprovado formulário (hsl(0, 84%, 60%))
   ✓ Marcação de reunião pendente (hsl(30, 100%, 50%))
   ✓ Marcação de reunião completo (hsl(217, 91%, 60%))
   ✓ Consultor (hsl(280, 70%, 50%))

🔐 2. VALIDANDO SUPABASE CONFIG...
   ✅ Supabase configurado (se havia backup)

📱 3. VALIDANDO EVOLUTION API CONFIG...
   ✅ Evolution API configurada (se havia backup)
```

---

## 🎯 COMANDOS RÁPIDOS (COPIE E COLE)

### Para Exportar:
```bash
npm run backup:config
git add data/config-backup.json
git commit -m "Backup configurações"
git push
```

### Para Importar:
```bash
npm install --legacy-peer-deps
npm run db:push
npm run restore:config
npm run dev
```

### Para Validar:
```bash
npm run validate:config
```

---

## 🔍 VERIFICAÇÃO MANUAL (Se Quiser Ter Certeza)

### 1. Verificar Labels via API
```bash
curl http://localhost:5000/api/whatsapp-complete/labels
```

**Deve retornar:**
```json
[
  {
    "id": 1,
    "nome": "Contato inicial",
    "cor": "hsl(0, 0%, 70%)",
    "formStatus": "not_sent",
    ...
  },
  ... (mais 6 labels)
]
```

### 2. Verificar Supabase Config
```bash
curl http://localhost:5000/api/config/supabase
```

**Se configurado, retorna:**
```json
{
  "url": "https://seu-projeto.supabase.co",
  "anonKey": "eyJ..."
}
```

### 3. Verificar Evolution API Status
```bash
curl http://localhost:5000/api/evolution/status
```

**Se configurado, retorna:**
```json
{
  "state": "open",
  "profile": "Seu Nome"
}
```

---

## 🚨 TROUBLESHOOTING

### ❌ Problema: "Labels não encontradas"

**Causa:** Restore não foi executado ou falhou

**Solução:**
```bash
# Verificar se arquivo existe
ls -la data/config-backup.json

# Se não existir, fazer backup agora no projeto anterior
# No projeto antigo:
npm run backup:config
git push

# No projeto novo:
git pull
npm run restore:config
```

### ❌ Problema: "Apenas 5 labels encontradas"

**Causa:** Arquivo de backup desatualizado

**Solução:**
```bash
# Verificar conteúdo do backup
cat data/config-backup.json

# Deve ter 7 labels na seção "labels"
# Se não tiver, refazer backup no projeto antigo
```

### ❌ Problema: "Supabase não configurado após restore"

**Causa:** Não havia credenciais no backup original

**Solução:**
```bash
# Configurar via UI
# Acessar: http://localhost:5000/configuracoes
# Seção Supabase → Inserir URL e Anon Key
# Salvar

# Depois fazer novo backup
npm run backup:config
```

---

## 📊 ESTRUTURA DO BACKUP

O arquivo `data/config-backup.json` tem esta estrutura:

```json
{
  "version": "1.0",
  "created_at": "2025-11-16T23:30:00.000Z",
  "labels": [
    {
      "nome": "Contato inicial",
      "cor": "hsl(0, 0%, 70%)",
      "formStatus": "not_sent",
      ...
    }
    ... (6 mais)
  ],
  "supabase_config": [
    {
      "supabaseUrl": "https://...",
      "supabaseAnonKey": "eyJ..."
    }
  ],
  "evolution_api_config": [
    {
      "baseUrl": "https://api.evolution...",
      "apiKey": "...",
      "instanceName": "..."
    }
  ],
  "app_settings": [...]
}
```

---

## ✅ CHECKLIST DE VALIDAÇÃO FINAL

Antes de usar o sistema em produção, verifique:

- [ ] ✅ `npm run validate:config` passa sem erros
- [ ] ✅ 7 labels aparecem em `/whatsapp`
- [ ] ✅ Labels têm cores corretas (verde, vermelho, amarelo, etc.)
- [ ] ✅ Supabase conecta (se configurado)
- [ ] ✅ Evolution API conecta (se configurado)
- [ ] ✅ WhatsApp exibe badges coloridas nos contatos
- [ ] ✅ Formulários sincronizam (se Supabase configurado)

---

## 🎓 ENTENDENDO O SISTEMA

### Como as Etiquetas São Preservadas?

1. **Seed Automático** (`server/lib/databaseSeed.ts`):
   - Cria as 7 labels no primeiro startup
   - Verifica se já existem (evita duplicatas)
   - Executado automaticamente quando servidor inicia

2. **Backup Manual** (`npm run backup:config`):
   - Extrai tudo do PostgreSQL
   - Salva em JSON versionado
   - Inclui timestamps

3. **Restore Manual** (`npm run restore:config`):
   - Lê JSON do backup
   - Limpa tabelas existentes
   - Insere dados do backup
   - Preserva relacionamentos

### Por Que 2 Sistemas (Seed + Backup)?

- **Seed:** Para novos usuários sem backup (setup inicial)
- **Backup/Restore:** Para preservar customizações e configurações

### Arquivos Críticos:

```
server/lib/databaseSeed.ts       ⭐ Seed automático (7 labels padrão)
server/seed-data.json            📋 Backup redundante hardcoded
scripts/backup-config.ts         💾 Script de backup
scripts/restore-config.ts        📥 Script de restore
scripts/validate-config.ts       ✅ Script de validação
data/config-backup.json          🎯 ARQUIVO PRINCIPAL DO BACKUP
```

---

## 🔐 SEGURANÇA

### O Backup Contém Dados Sensíveis?

**SIM!** O arquivo `data/config-backup.json` contém:
- ✅ Chaves Supabase (anon key é pública, mas URL pode ser sensível)
- ✅ Chaves Evolution API (privadas!)
- ✅ Configurações do sistema

### Recomendações:

1. **NÃO** compartilhe `config-backup.json` publicamente
2. **SIM** commit no GitHub privado
3. **NÃO** use em repositórios públicos sem remover chaves
4. **SIM** use `.gitignore` se necessário (mas aí perde o backup!)

### Alternativa Segura:

Se repositório é público, use **Replit Secrets** ao invés de backup:
- Configure Supabase via Secrets
- Configure Evolution via Secrets
- Sistema detecta automaticamente

---

## 📞 SUPORTE

Se algo der errado:

1. **Verifique os logs:** Console do servidor tem detalhes
2. **Execute validação:** `npm run validate:config`
3. **Consulte checklist:** `CHECKLIST_POS_IMPORTACAO.md`
4. **Documentação completa:** `WHATSAPP_LABELS_AUTO_SYNC.md`

---

## 🎯 RESUMO EXECUTIVO

### Para NÃO Perder Configurações:

1. **ANTES de exportar:** `npm run backup:config` + `git push`
2. **DEPOIS de importar:** `npm run restore:config`
3. **Sempre validar:** `npm run validate:config`

### Arquivos que NUNCA Deve Deletar:

- ✅ `data/config-backup.json` (backup principal)
- ✅ `server/lib/databaseSeed.ts` (seed automático)
- ✅ `scripts/backup-config.ts` (script de backup)
- ✅ `scripts/restore-config.ts` (script de restore)
- ✅ `GUIA_PRESERVACAO_100_PORCENTO.md` (este guia!)

---

**Última atualização:** 16/11/2025  
**Versão:** 1.0  
**Status:** ✅ Sistema de preservação 100% testado e funcionando

**🎉 Com este guia, você NUNCA MAIS perderá configurações!**
