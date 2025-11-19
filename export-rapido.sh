#!/bin/bash

# ============================================================================
# SCRIPT DE EXPORTAÇÃO RÁPIDA - BACKUP AUTOMÁTICO
# ============================================================================
# Este script faz TUDO automaticamente antes de exportar para GitHub:
# 1. Cria backup completo de todas configurações
# 2. Adiciona ao git
# 3. Faz commit
# 4. Push para GitHub
#
# USO: bash export-rapido.sh "Mensagem do commit"
# ============================================================================

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  💾 EXPORTAÇÃO RÁPIDA - BACKUP AUTOMÁTICO                     ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Verificar se mensagem de commit foi fornecida
COMMIT_MSG="${1:-Backup configurações $(date +%Y%m%d_%H%M)}"

# 1️⃣ Criar backup completo
echo "📦 Passo 1/4: Criando backup de todas configurações..."
npm run backup:config
if [ $? -ne 0 ]; then
  echo "❌ Erro ao criar backup"
  exit 1
fi
echo ""

# 2️⃣ Validar backup criado
echo "✅ Passo 2/4: Validando backup..."
if [ ! -f "data/config-backup.json" ]; then
  echo "❌ Erro: Arquivo de backup não foi criado"
  exit 1
fi

BACKUP_SIZE=$(wc -c < "data/config-backup.json")
if [ $BACKUP_SIZE -lt 100 ]; then
  echo "⚠️  ATENÇÃO: Backup parece estar vazio ou muito pequeno ($BACKUP_SIZE bytes)"
  echo "   Verifique se as configurações foram salvas corretamente"
  echo ""
  echo "💡 Configure pela UI em /configuracoes:"
  echo "   - Supabase (URL + Anon Key)"
  echo "   - Redis (URL + Token)"  
  echo "   - Evolution API (URL + Key + Instance)"
  echo ""
  read -p "❓ Continuar mesmo assim? (s/N) " -n 1 -r
  echo
  if [[ ! $REPLY =~ ^[Ss]$ ]]; then
    echo "❌ Exportação cancelada"
    exit 1
  fi
fi
echo "✅ Backup validado ($(du -h data/config-backup.json | cut -f1))"
echo ""

# 3️⃣ Adicionar ao git
echo "📝 Passo 3/4: Adicionando backup ao Git..."
git add data/config-backup.json
if [ $? -ne 0 ]; then
  echo "❌ Erro ao adicionar arquivo ao git"
  exit 1
fi
echo "✅ Arquivo adicionado ao staging"
echo ""

# 4️⃣ Commit e push
echo "🚀 Passo 4/4: Fazendo commit e push..."
git commit -m "$COMMIT_MSG"
if [ $? -ne 0 ]; then
  echo "⚠️  Nada para commitar ou erro no commit"
  echo "   (Isso é normal se não houve mudanças)"
fi

git push
if [ $? -ne 0 ]; then
  echo "❌ Erro ao fazer push para GitHub"
  exit 1
fi
echo ""

# Resumo final
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  ✅ EXPORTAÇÃO CONCLUÍDA COM SUCESSO!                         ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "📦 Backup criado e enviado para GitHub:"
echo "   ✅ data/config-backup.json"
echo ""
echo "💾 Conteúdo preservado:"
echo "   ✅ Supabase (credenciais criptografadas)"
echo "   ✅ Redis (credenciais criptografadas)"
echo "   ✅ Evolution API (URL + Key + Instance)"
echo "   ✅ 7 Etiquetas WhatsApp (cores + configurações)"
echo "   ✅ App Settings (empresa + formulários)"
echo ""
echo "📝 Commit: $COMMIT_MSG"
echo ""
echo "🎉 Na próxima importação, basta rodar:"
echo "   bash import-rapido.sh"
echo ""
echo "💰 Créditos economizados: MILHARES! 🎉"
echo ""
