# ExecutiveAI Pro - Preservação 100% SEM Gastar Créditos

## 🎯 SOLUÇÃO COMPLETA EM 1 COMANDO

### ⬇️ IMPORTANDO DO GITHUB (após git pull)
```bash
bash import-rapido.sh
```

**Pronto!** Restaura TUDO automaticamente:
- ✅ Supabase (credenciais)
- ✅ Redis (credenciais)
- ✅ Evolution API (credenciais)
- ✅ 7 Etiquetas WhatsApp (cores + configurações)
- ✅ App Settings (empresa + formulários ativos)

**Tempo:** 2 minutos | **Créditos:** ZERO

---

### ⬆️ EXPORTANDO PARA GITHUB (antes de git push)
```bash
bash export-rapido.sh "Mensagem do commit"
```

**Pronto!** Faz backup de TUDO e envia para GitHub:
- ✅ Cria backup completo
- ✅ Adiciona ao git
- ✅ Faz commit
- ✅ Push para GitHub

**Tempo:** 30 segundos | **Créditos:** ZERO

---

## 📋 COMANDOS MANUAIS (se preferir fazer passo a passo)

### Antes de Exportar:
```bash
npm run backup:config
git add data/config-backup.json
git commit -m "Backup"
git push
```

### Depois de Importar:
```bash
npm install --legacy-peer-deps
npm run db:push
npm run restore:config
npm run dev
```

---

## 🔧 COMANDOS ÚTEIS

```bash
npm run backup:config     # Criar backup
npm run restore:config    # Restaurar backup
npm run validate:config   # Validar se está tudo OK
npm run dev               # Iniciar servidor
```

---

## 📦 O QUE É PRESERVADO

**Arquivo único:** `data/config-backup.json` (4KB)

**Contém:**
1. **Supabase** - URL + Anon Key (criptografado)
2. **Redis** - URL + Token (criptografado)
3. **Evolution API** - URL + API Key + Instance Name
4. **WhatsApp Labels (7):**
   - Contato inicial (cinza)
   - Formulário incompleto (amarelo)
   - Aprovado formulário (verde)
   - Reprovado formulário (vermelho)
   - Marcação reunião pendente (laranja)
   - Marcação reunião completo (azul)
   - Consultor (roxo)
5. **App Settings** - Nome empresa, formulário ativo, etc

---

## ⚠️ IMPORTANTE

### ✅ SEMPRE fazer backup antes de:
- Dar push no GitHub
- Fazer mudanças grandes
- Exportar projeto

### ✅ SEMPRE restaurar após:
- Importar do GitHub
- Clonar projeto novo
- Resetar banco de dados

### ❌ NUNCA:
- Deletar `data/config-backup.json`
- Esquecer de commitar backup
- Pular o restore após import

---

## 🆘 TROUBLESHOOTING

### ❌ "Arquivo de backup não encontrado"
**Causa:** Não fez backup antes de exportar  
**Solução:** Configure tudo em `/configuracoes` e rode `npm run backup:config`

### ⚠️ "Backup está vazio"
**Causa:** Não configurou credenciais antes do backup  
**Solução:** 
1. Acesse `http://localhost:5000/configuracoes`
2. Configure Supabase, Redis, Evolution API
3. Rode `npm run backup:config`

### ❌ "Etiquetas WhatsApp sumindo"
**Causa:** Não rodou restore após importar  
**Solução:** `npm run restore:config`

---

## 💰 ECONOMIA DE CRÉDITOS

| Ação | Antes | Agora |
|------|-------|-------|
| **Importar do GitHub** | 50.000+ créditos<br>30+ minutos | 0 créditos<br>2 minutos |
| **Exportar para GitHub** | 10.000+ créditos<br>10+ minutos | 0 créditos<br>30 segundos |
| **Total por ciclo** | 60.000+ créditos | **0 créditos** ✅ |

---

## 📚 DOCUMENTAÇÃO COMPLETA

- **[GUIA_RAPIDO_SEM_CREDITOS.md](GUIA_RAPIDO_SEM_CREDITOS.md)** - Guia detalhado
- **[README.md](README.md)** - Documentação completa do projeto

---

## 🎉 RESULTADO FINAL

### ❌ Método Antigo (RUIM):
1. Importar do GitHub
2. Chamar agente IA
3. Agente configura tudo (gasta créditos)
4. Esperar 30+ minutos
5. Gastar 50.000+ créditos

### ✅ Método Novo (BOM):
1. Importar do GitHub
2. `bash import-rapido.sh`
3. **Pronto! Zero créditos!**

---

**✅ Nunca mais gaste créditos em importações! 🎉**
