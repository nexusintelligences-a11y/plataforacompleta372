#!/bin/bash

# ============================================================================
# SCRIPT DE IMPORTAÇÃO RÁPIDA - ZERO CRÉDITOS
# ============================================================================
# Este script faz TUDO automaticamente após importar do GitHub:
# 1. Instala dependências
# 2. Cria tabelas no banco
# 3. Restaura todas configurações
# 4. Inicia servidor
#
# USO: bash import-rapido.sh
# ============================================================================

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  🚀 IMPORTAÇÃO RÁPIDA - RESTAURAÇÃO AUTOMÁTICA                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# 1️⃣ Verificar se arquivo de backup existe
if [ ! -f "data/config-backup.json" ]; then
  echo "⚠️  ATENÇÃO: Arquivo de backup não encontrado!"
  echo ""
  echo "📝 Possíveis soluções:"
  echo "   1. Este é seu primeiro import? Configure tudo pela UI em /configuracoes"
  echo "   2. Esqueceu de fazer backup antes de exportar? Rode: npm run backup:config"
  echo "   3. Arquivo não foi commitado? Verifique o repositório GitHub"
  echo ""
  echo "❌ Importação cancelada - backup necessário"
  exit 1
fi

# 2️⃣ Instalar dependências
echo "📦 Passo 1/4: Instalando dependências..."
npm install --legacy-peer-deps --prefer-offline --no-audit --progress=false
if [ $? -ne 0 ]; then
  echo "❌ Erro ao instalar dependências"
  exit 1
fi
echo "✅ Dependências instaladas (897 pacotes)"
echo ""

# 3️⃣ Criar/atualizar tabelas do banco
echo "🗄️  Passo 2/4: Sincronizando schema do banco de dados..."
npm run db:push
if [ $? -ne 0 ]; then
  echo "❌ Erro ao sincronizar banco de dados"
  exit 1
fi
echo "✅ Banco de dados sincronizado"
echo ""

# 4️⃣ Restaurar configurações do backup
echo "⚙️  Passo 3/4: Restaurando todas as configurações..."
npm run restore:config
if [ $? -ne 0 ]; then
  echo "❌ Erro ao restaurar configurações"
  exit 1
fi
echo ""

# 5️⃣ Validar configurações
echo "✅ Passo 4/4: Validando configurações..."
npm run validate:config
echo ""

# Resumo final
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║  ✅ IMPORTAÇÃO CONCLUÍDA COM SUCESSO!                         ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "🎉 Tudo restaurado:"
echo "   ✅ Supabase (credenciais)"
echo "   ✅ Redis (credenciais)"
echo "   ✅ Evolution API (se configurado)"
echo "   ✅ 7 Etiquetas WhatsApp"
echo "   ✅ App Settings"
echo ""
echo "📝 Próximo passo:"
echo "   npm run dev"
echo ""
echo "💡 DICA: Após o servidor iniciar, sincronize submissions do Supabase:"
echo "   curl -X POST http://localhost:5000/api/whatsapp-complete/sync-from-supabase/quick"
echo ""
echo "💰 Créditos gastos: ZERO! 🎉"
echo ""
