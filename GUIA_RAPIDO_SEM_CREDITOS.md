# 🚀 GUIA RÁPIDO - ZERO CRÉDITOS

## ⚡ ANTES DE EXPORTAR (GitHub Push)

```bash
npm run backup:config
git add data/config-backup.json
git commit -m "Backup configurações"
git push
```

**Pronto!** Todas configurações salvas em 1 arquivo: `data/config-backup.json`

---

## ⚡ DEPOIS DE IMPORTAR (GitHub Pull)

```bash
npm install --legacy-peer-deps
npm run db:push
npm run restore:config
npm run dev
```

**Pronto!** Tudo restaurado automaticamente:
- ✅ Supabase
- ✅ Redis  
- ✅ Evolution API
- ✅ 7 Etiquetas WhatsApp
- ✅ App Settings
- ✅ Automações

---

## 🎯 O QUE ESTE SISTEMA FAZ

### Preserva 100%:
1. **Credenciais Supabase** (URL + Anon Key)
2. **Credenciais Redis** (URL + Token)
3. **Credenciais Evolution API** (URL + Key + Instance)
4. **7 Etiquetas WhatsApp** com cores e configurações
5. **App Settings** (empresa, formulários ativos, etc)

### Arquivo único:
- `data/config-backup.json` (4KB) - **SEMPRE commitar!**

---

## 📋 CHECKLIST IMPORTAÇÃO RÁPIDA

### 1️⃣ Primeira vez importando?
```bash
# No Replit após importar do GitHub:
npm install --legacy-peer-deps
npm run db:push
npm run restore:config  # ⭐ RESTAURA TUDO
npm run dev
```

### 2️⃣ Precisa fazer backup novo?
```bash
# Antes de dar push no GitHub:
npm run backup:config
git add data/config-backup.json
git commit -m "Backup"
git push
```

### 3️⃣ Validar se está tudo OK?
```bash
npm run validate:config
```

Deve mostrar:
```
✅ 7 labels WhatsApp
✅ Supabase configurado
✅ Redis configurado
✅ Evolution API configurado (se foi configurado antes)
```

---

## 🔧 TROUBLESHOOTING

### ❌ "Arquivo de backup não encontrado"
**Solução:** Você não fez backup antes de exportar
```bash
# Configure tudo pela UI em /configuracoes
# Depois rode:
npm run backup:config
git add data/config-backup.json
git commit -m "Primeiro backup"
git push
```

### ❌ "Backup está vazio"
**Solução:** Configure pela UI primeiro
1. Acesse: `http://localhost:5000/configuracoes`
2. Configure: Supabase, Redis, Evolution API
3. Salve tudo
4. Rode: `npm run backup:config`

### ⚠️ Etiquetas WhatsApp sumindo?
**Solução:** Sempre rode `restore:config` após importar
```bash
npm run restore:config
npm run dev
```

---

## 💰 ECONOMIA DE CRÉDITOS

### ❌ ANTES (gastava MUITOS créditos):
1. Importar do GitHub
2. Chamar agente para configurar tudo
3. Agente reinstala, configura banco, etc
4. **Gastar 50.000+ créditos**

### ✅ AGORA (ZERO créditos):
1. Importar do GitHub  
2. `npm run restore:config`
3. `npm run dev`
4. **Pronto! Zero créditos gastos**

---

## 🎓 WORKFLOW COMPLETO

### Exportando para GitHub:
```bash
# 1. Fazer backup
npm run backup:config

# 2. Commit + Push
git add data/config-backup.json
git commit -m "Backup config $(date +%Y%m%d)"
git push
```

### Importando do GitHub:
```bash
# 1. Instalar dependências
npm install --legacy-peer-deps

# 2. Criar tabelas banco
npm run db:push

# 3. Restaurar configurações
npm run restore:config

# 4. Iniciar servidor
npm run dev
```

**Total de comandos:** 4 (pode copiar/colar todos de uma vez!)

---

## 📝 IMPORTANTE

### SEMPRE fazer backup antes de:
- ✅ Dar push no GitHub
- ✅ Fazer mudanças grandes
- ✅ Exportar o projeto

### NUNCA esquecer de:
- ✅ Commitar `data/config-backup.json`
- ✅ Rodar `restore:config` após importar
- ✅ Validar com `validate:config`

---

## 🎉 RESULTADO

**Antes:** 
- ⏱️ 30+ minutos configurando
- 💰 50.000+ créditos gastos
- 😓 Estresse configurando tudo de novo

**Agora:**
- ⏱️ 2 minutos (4 comandos)
- 💰 ZERO créditos
- 😎 Tudo restaurado automaticamente

---

## 🆘 AJUDA RÁPIDA

### Comandos principais:
```bash
npm run backup:config    # Salvar configurações
npm run restore:config   # Restaurar configurações
npm run validate:config  # Validar tudo está OK
npm run dev              # Iniciar servidor
```

### Arquivos importantes:
- `data/config-backup.json` - NUNCA deletar, sempre commitar
- `scripts/backup-config.ts` - Script de backup
- `scripts/restore-config.ts` - Script de restore

---

**✅ Pronto! Agora você NUNCA MAIS vai gastar créditos em importações! 🎉**
