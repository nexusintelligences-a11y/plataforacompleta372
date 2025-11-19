# 🚀 GUIA COMPLETO - REPLICAÇÃO 100% SUPABASE

## 📋 Índice

1. [Introdução](#introdução)
2. [Resumo Executivo](#resumo-executivo)
3. [Tabelas do Sistema](#tabelas-do-sistema)
4. [Código SQL Completo](#código-sql-completo)
5. [Configurações Avançadas](#configurações-avançadas)
6. [Checklist de Verificação](#checklist-de-verificação)

---

## Introdução

Este documento contém **TODAS** as instruções necessárias para replicar 100% do Supabase da plataforma ExecutiveAI Pro para cada novo cliente. Cada cliente terá seu próprio Supabase com estrutura idêntica.

### ✅ O que este guia cobre:

- **14 tabelas principais** do sistema
- Todos os **índices** para performance
- Todas as **funções e triggers**
- Todas as **policies RLS** (Row Level Security)
- Configurações de **relacionamentos**
- **Validações** de integridade

---

## Resumo Executivo

### 📊 Total de Tabelas: 14

| Módulo | Quantidade | Tabelas |
|--------|-----------|---------|
| **WORKSPACE** | 3 | workspace_pages, workspace_databases, workspace_boards |
| **FORMULÁRIOS** | 4 | forms, form_submissions, completion_pages, form_templates |
| **PRODUTO** | 5 | products, suppliers, resellers, categories, print_queue |
| **FATURAMENTO** | 1 | files |
| **DASHBOARD** | 1 | dashboard_completo_v5_base |

### 🎯 Campos Especiais Importantes:

- **JSONB**: Usado para armazenar dados complexos (arrays, objetos)
- **UUID**: IDs únicos gerados automaticamente
- **TIMESTAMPTZ**: Timestamps com timezone (UTC)
- **BIGINT**: Para created_at/updated_at em formato Unix timestamp

---

## Tabelas do Sistema

### 1️⃣ MÓDULO WORKSPACE (Notion-Style)

#### 1.1 workspace_pages

**Descrição**: Armazena páginas do workspace tipo Notion com blocos editáveis.

**Campos Principais**:
- `id` (UUID): Identificador único da página
- `title` (TEXT): Título da página
- `icon` (TEXT): Emoji/ícone da página
- `parent_id` (UUID): ID da página pai (para hierarquia)
- `blocks` (JSONB): Array de blocos de conteúdo
- `databases` (JSONB): Databases incorporadas na página
- `created_at` (BIGINT): Timestamp de criação Unix
- `updated_at` (BIGINT): Timestamp de atualização Unix
- `tenant_id` (TEXT): ID do tenant (multi-tenancy)
- `client_id` (TEXT): ID do cliente

**Índices**:
- `idx_workspace_pages_parent`: Para buscar páginas filhas
- `idx_workspace_pages_client`: Para filtrar por cliente

**⚠️ IMPORTANTE**: 
- `created_at` e `updated_at` são BIGINT (Unix timestamp em milissegundos)
- `blocks` contém estrutura JSON complexa com tipos de blocos variados

---

#### 1.2 workspace_databases

**Descrição**: Databases tipo Notion com colunas, linhas e views personalizáveis.

**Campos Principais**:
- `id` (UUID): Identificador único
- `name` (TEXT): Nome da database
- `properties` (JSONB): Definição das colunas/propriedades
- `items` (JSONB): Array com todas as linhas de dados
- `created_at` (BIGINT): Timestamp Unix
- `updated_at` (BIGINT): Timestamp Unix
- `tenant_id` (TEXT): ID do tenant
- `client_id` (TEXT): ID do cliente

**Índice**:
- `idx_workspace_databases_client`: Filtro por cliente

**Estrutura JSONB**:
```json
{
  "properties": {
    "campo1": { "type": "text", "name": "Nome" },
    "campo2": { "type": "number", "name": "Valor" }
  },
  "items": [
    { "id": "uuid", "campo1": "Texto", "campo2": 100 }
  ]
}
```

---

#### 1.3 workspace_boards

**Descrição**: Quadros Kanban estilo Trello com colunas e cards.

**Campos Principais**:
- `id` (UUID): Identificador único
- `name` (TEXT): Nome do quadro
- `columns` (JSONB): Array de colunas do Kanban
- `created_at` (BIGINT): Timestamp Unix
- `updated_at` (BIGINT): Timestamp Unix
- `tenant_id` (TEXT): ID do tenant
- `client_id` (TEXT): ID do cliente

**Índice**:
- `idx_workspace_boards_client`: Filtro por cliente

---

### 2️⃣ MÓDULO FORMULÁRIOS

#### 2.1 completion_pages

**Descrição**: Páginas de conclusão personalizadas exibidas após formulário.

**Campos Principais**:
- `id` (UUID): Identificador único
- `name` (TEXT): Nome interno da página
- `title` (TEXT): Título exibido (padrão: "Obrigado!")
- `subtitle` (TEXT): Subtítulo opcional
- `success_message` (TEXT): Mensagem para aprovados
- `failure_message` (TEXT): Mensagem para reprovados
- `show_score` (BOOLEAN): Mostrar pontuação
- `show_tier_badge` (BOOLEAN): Mostrar badge de tier
- `logo` (TEXT): URL do logo
- `logo_align` (TEXT): Alinhamento (center, left, right)
- `success_icon_color` (TEXT): Cor do ícone de sucesso
- `failure_icon_color` (TEXT): Cor do ícone de falha
- `success_icon_image` (TEXT): URL imagem customizada sucesso
- `failure_icon_image` (TEXT): URL imagem customizada falha
- `success_icon_type` (TEXT): Tipo do ícone (check-circle, etc)
- `failure_icon_type` (TEXT): Tipo do ícone (x-circle, etc)
- `cta_text` (TEXT): Texto do botão CTA
- `cta_url` (TEXT): URL do botão CTA
- `custom_content` (TEXT): Conteúdo HTML customizado
- `design_config` (JSONB): Configuração completa de design
- `created_at` (TIMESTAMPTZ): Data de criação
- `updated_at` (TIMESTAMPTZ): Data de atualização

**design_config estrutura**:
```json
{
  "colors": {
    "primary": "hsl(221, 83%, 53%)",
    "secondary": "hsl(210, 40%, 96%)",
    "background": "hsl(0, 0%, 100%)",
    "text": "hsl(222, 47%, 11%)"
  },
  "typography": {
    "fontFamily": "Inter",
    "titleSize": "2xl",
    "textSize": "base"
  },
  "spacing": "comfortable"
}
```

**Índice**:
- `idx_completion_pages_created`: Ordenar por data

---

#### 2.2 forms

**Descrição**: Templates de formulários com pontuação e personalização completa.

**Campos Principais**:
- `id` (UUID): Identificador único
- `title` (TEXT): Título do formulário
- `description` (TEXT): Descrição
- `welcome_title` (TEXT): Título da tela de boas-vindas
- `welcome_message` (TEXT): Mensagem de boas-vindas
- `welcome_config` (JSONB): Configuração da welcome page
- `questions` (JSONB): Array de perguntas
- `elements` (JSONB): Elementos adicionais
- `passing_score` (INTEGER): Pontuação mínima (padrão: 0)
- `score_tiers` (JSONB): Níveis de pontuação (Bronze, Prata, Ouro)
- `design_config` (JSONB): Cores, tipografia, logo, espaçamento
- `completion_page_id` (UUID): FK para completion_pages
- `slug` (TEXT): URL amigável
- `status` (TEXT): draft, published, archived
- `tags` (JSONB): Tags para organização
- `created_at` (TIMESTAMPTZ): Data de criação
- `updated_at` (TIMESTAMPTZ): Data de atualização

**Índices**:
- `idx_forms_created`: Ordenar por data
- `idx_forms_completion_page`: Buscar por página de conclusão
- `idx_forms_status`: Filtrar por status

**Relacionamento**:
- `completion_page_id REFERENCES completion_pages(id) ON DELETE SET NULL`

**questions estrutura exemplo**:
```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "text": "Qual sua experiência?",
    "options": [
      { "text": "Iniciante", "score": 1 },
      { "text": "Intermediário", "score": 3 },
      { "text": "Avançado", "score": 5 }
    ],
    "required": true
  }
]
```

---

#### 2.3 form_submissions

**Descrição**: Respostas enviadas pelos usuários.

**Campos Principais**:
- `id` (UUID): Identificador único
- `form_id` (UUID): FK para forms
- `answers` (JSONB): Respostas completas
- `total_score` (INTEGER): Pontuação total
- `passed` (BOOLEAN): Se passou na pontuação mínima
- `contact_name` (TEXT): Nome do contato
- `contact_email` (TEXT): Email do contato
- `contact_phone` (TEXT): Telefone do contato
- `contact_cpf` (TEXT): CPF do contato
- `created_at` (TIMESTAMPTZ): Data de envio

**Índices**:
- `idx_form_submissions_form`: Buscar por formulário
- `idx_form_submissions_created`: Ordenar por data
- `idx_form_submissions_phone`: Buscar por telefone
- `idx_form_submissions_cpf`: Buscar por CPF
- `idx_form_submissions_passed`: Filtrar aprovados/reprovados

**Relacionamento**:
- `form_id REFERENCES forms(id) ON DELETE CASCADE`

**⚠️ CAMPO CRÍTICO**: `contact_cpf` foi adicionado posteriormente!

---

#### 2.4 form_templates

**Descrição**: Templates reutilizáveis de formulários.

**Campos Principais**:
- `id` (UUID): Identificador único
- `name` (TEXT): Nome do template
- `description` (TEXT): Descrição
- `thumbnail_url` (TEXT): URL da miniatura
- `design_config` (JSONB): Configuração de design
- `questions` (JSONB): Perguntas pré-configuradas
- `is_default` (BOOLEAN): Se é template padrão
- `created_at` (TIMESTAMPTZ): Data de criação
- `updated_at` (TIMESTAMPTZ): Data de atualização

**Índices**:
- `idx_form_templates_created`: Ordenar por data
- `idx_form_templates_default`: Filtrar templates padrão

---

### 3️⃣ MÓDULO PRODUTO

#### 3.1 products

**Descrição**: Catálogo completo de produtos com preços e custos.

**Campos Principais**:
- `id` (UUID): Identificador único
- `image` (TEXT): URL da imagem
- `barcode` (TEXT): Código de barras ÚNICO
- `reference` (TEXT): Referência do produto
- `description` (TEXT): Descrição do produto
- `number` (TEXT): Número do produto
- `color` (TEXT): Cor
- `category` (TEXT): Categoria
- `subcategory` (TEXT): Subcategoria
- `price` (NUMERIC(10,2)): Preço de venda
- `stock` (INTEGER): Estoque atual
- `supplier` (TEXT): Fornecedor
- `weight` (TEXT): Peso
- `gold_plating_millesimal` (TEXT): Banho de ouro milesimal
- `purchase_cost` (NUMERIC(10,2)): Custo de compra
- `gold_plating_cost` (NUMERIC(10,2)): Custo banho ouro
- `rhodium_plating_cost` (NUMERIC(10,2)): Custo banho ródio
- `silver_plating_cost` (NUMERIC(10,2)): Custo banho prata
- `varnish_cost` (NUMERIC(10,2)): Custo verniz
- `labor_cost` (NUMERIC(10,2)): Custo mão de obra
- `wholesale_price` (NUMERIC(10,2)): Preço atacado
- `nfe_data` (TEXT): Dados da nota fiscal
- `created_at` (TIMESTAMPTZ): Data de criação

**Índices**:
- `idx_products_barcode`: Busca por código de barras
- `idx_products_category`: Filtrar por categoria
- `idx_products_supplier`: Filtrar por fornecedor

**⚠️ IMPORTANTE**: `barcode` deve ser UNIQUE!

---

#### 3.2 suppliers

**Descrição**: Fornecedores de produtos.

**Campos Principais**:
- `id` (UUID): Identificador único
- `nome` (TEXT): Nome do fornecedor
- `cpf_cnpj` (TEXT): CPF ou CNPJ ÚNICO
- `razao_social` (TEXT): Razão social
- `inscricao_estadual` (TEXT): Inscrição estadual
- `referencia` (TEXT): Referência
- `endereco` (TEXT): Endereço
- `numero` (TEXT): Número
- `bairro` (TEXT): Bairro
- `cidade` (TEXT): Cidade
- `uf` (TEXT): Estado
- `cep` (TEXT): CEP
- `pais` (TEXT): País
- `nome_contato` (TEXT): Nome do contato
- `email` (TEXT): Email
- `telefone` (TEXT): Telefone principal
- `telefone2` (TEXT): Telefone secundário
- `whatsapp` (TEXT): WhatsApp
- `observacoes` (TEXT): Observações

**Índices**:
- `idx_suppliers_cpf_cnpj`: Busca por documento
- `idx_suppliers_nome`: Busca por nome

---

#### 3.3 resellers

**Descrição**: Revendedores cadastrados.

**Campos Principais**:
- `id` (UUID): Identificador único
- `nome` (TEXT): Nome do revendedor
- `cpf` (TEXT): CPF ÚNICO
- `telefone` (TEXT): Telefone
- `email` (TEXT): Email
- `tipo` (TEXT): Tipo de revendedor
- `nivel` (TEXT): Nível do revendedor

**Índices**:
- `idx_resellers_cpf`: Busca por CPF
- `idx_resellers_nome`: Busca por nome

---

#### 3.4 categories

**Descrição**: Categorias de produtos.

**Campos Principais**:
- `id` (UUID): Identificador único
- `nome` (TEXT): Nome da categoria ÚNICO
- `etiqueta` (TEXT): Etiqueta padrão
- `etiqueta_customizada` (TEXT): Etiqueta personalizada
- `produtos_vinculados` (INTEGER): Contador de produtos

**Índice**:
- `idx_categories_nome`: Busca por nome

---

#### 3.5 print_queue

**Descrição**: Fila de impressão de etiquetas.

**Campos Principais**:
- `id` (UUID): Identificador único
- `product` (JSONB): Dados completos do produto
- `quantity` (INTEGER): Quantidade a imprimir
- `parcelas` (INTEGER): Número de parcelas
- `created_at` (TIMESTAMPTZ): Data de adição

**Índice**:
- `idx_print_queue_created`: Ordenar por data

**product estrutura**:
```json
{
  "id": "uuid",
  "barcode": "123456",
  "description": "Produto Exemplo",
  "price": "99.90",
  "category": "Acessórios"
}
```

---

### 4️⃣ MÓDULO FATURAMENTO

#### 4.1 files

**Descrição**: Arquivos uploadados (recibos, notas fiscais, documentos).

**Campos Principais**:
- `id` (UUID): Identificador único
- `name` (TEXT): Nome do arquivo
- `file_path` (TEXT): Caminho no storage
- `file_type` (TEXT): Tipo MIME
- `file_size` (BIGINT): Tamanho em bytes
- `upload_date` (TIMESTAMPTZ): Data do upload
- `category` (TEXT): Categoria do arquivo
- `tenant_id` (TEXT): ID do tenant
- `client_id` (TEXT): ID do cliente
- `metadata` (JSONB): Metadados adicionais

**Índices**:
- `idx_files_client`: Filtrar por cliente
- `idx_files_category`: Filtrar por categoria
- `idx_files_upload_date`: Ordenar por data

---

### 5️⃣ MÓDULO DASHBOARD

#### 5.1 dashboard_completo_v5_base

**Descrição**: Tabela legada para compatibilidade com dashboard.

**Campos Principais**:
- `id` (UUID): Identificador único
- `nome` (TEXT): Nome
- `email` (TEXT): Email
- `telefone` (TEXT): Telefone
- `status` (TEXT): Status
- `ultimo_contato` (TIMESTAMPTZ): Último contato
- `valor_total` (NUMERIC(10,2)): Valor total
- `tags` (TEXT[]): Array de tags
- `observacoes` (TEXT): Observações
- `created_at` (TIMESTAMPTZ): Data de criação
- `updated_at` (TIMESTAMPTZ): Data de atualização

**Índices**:
- `idx_dashboard_nome`: Busca por nome
- `idx_dashboard_ultimo_contato`: Ordenar por último contato
- `idx_dashboard_status`: Filtrar por status

---

## Código SQL Completo

### 🎯 Script SQL - Copie e Cole no Supabase SQL Editor

```sql
-- =====================================================
-- SCHEMA COMPLETO DO SUPABASE - ATUALIZADO
-- ExecutiveAI Pro - Business Management SaaS Platform
-- =====================================================
-- Execute este arquivo completo no SQL Editor do Supabase
-- para criar todas as tabelas necessárias
-- =====================================================

-- =====================================================
-- 1. WORKSPACE TABLES (Módulo Notion-style)
-- =====================================================

-- Páginas do Workspace
CREATE TABLE IF NOT EXISTS workspace_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  icon TEXT,
  parent_id UUID,
  blocks JSONB DEFAULT '[]'::jsonb,
  databases JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  tenant_id TEXT,
  client_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_workspace_pages_parent ON workspace_pages(parent_id);
CREATE INDEX IF NOT EXISTS idx_workspace_pages_client ON workspace_pages(client_id);

-- Databases do Workspace
CREATE TABLE IF NOT EXISTS workspace_databases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  properties JSONB DEFAULT '{}'::jsonb,
  items JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  tenant_id TEXT,
  client_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_workspace_databases_client ON workspace_databases(client_id);

-- Boards Kanban do Workspace
CREATE TABLE IF NOT EXISTS workspace_boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  columns JSONB DEFAULT '[]'::jsonb,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL,
  tenant_id TEXT,
  client_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_workspace_boards_client ON workspace_boards(client_id);

-- =====================================================
-- 2. FORMS TABLES (Plataforma de Formulários)
-- =====================================================

-- Páginas de Conclusão Personalizadas
CREATE TABLE IF NOT EXISTS completion_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT 'Obrigado!',
  subtitle TEXT,
  success_message TEXT NOT NULL DEFAULT 'Parabéns! Você está qualificado. Entraremos em contato em breve.',
  failure_message TEXT NOT NULL DEFAULT 'Obrigado pela sua participação. Infelizmente você não atingiu a pontuação mínima.',
  show_score BOOLEAN DEFAULT true,
  show_tier_badge BOOLEAN DEFAULT true,
  logo TEXT,
  logo_align TEXT DEFAULT 'center',
  success_icon_color TEXT DEFAULT 'hsl(142, 71%, 45%)',
  failure_icon_color TEXT DEFAULT 'hsl(0, 84%, 60%)',
  success_icon_image TEXT,
  failure_icon_image TEXT,
  success_icon_type TEXT DEFAULT 'check-circle',
  failure_icon_type TEXT DEFAULT 'x-circle',
  cta_text TEXT,
  cta_url TEXT,
  custom_content TEXT,
  design_config JSONB DEFAULT '{
    "colors": {
      "primary": "hsl(221, 83%, 53%)",
      "secondary": "hsl(210, 40%, 96%)",
      "background": "hsl(0, 0%, 100%)",
      "text": "hsl(222, 47%, 11%)"
    },
    "typography": {
      "fontFamily": "Inter",
      "titleSize": "2xl",
      "textSize": "base"
    },
    "spacing": "comfortable"
  }'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_completion_pages_created ON completion_pages(created_at DESC);

-- Templates de Formulários
CREATE TABLE IF NOT EXISTS forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Informações básicas
  title TEXT NOT NULL,
  description TEXT,
  
  -- Welcome page
  welcome_title TEXT,
  welcome_message TEXT,
  welcome_config JSONB,
  
  -- Perguntas e estrutura
  questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  elements JSONB DEFAULT '[]'::jsonb,
  
  -- Sistema de pontuação
  passing_score INTEGER NOT NULL DEFAULT 0,
  score_tiers JSONB,
  
  -- Personalização completa de design
  design_config JSONB DEFAULT '{
    "colors": {
      "primary": "hsl(221, 83%, 53%)",
      "secondary": "hsl(210, 40%, 96%)",
      "background": "hsl(0, 0%, 100%)",
      "text": "hsl(222, 47%, 11%)"
    },
    "typography": {
      "fontFamily": "Inter",
      "titleSize": "2xl",
      "textSize": "base"
    },
    "logo": null,
    "spacing": "comfortable"
  }'::jsonb,
  
  -- Página de conclusão customizada
  completion_page_id UUID REFERENCES completion_pages(id) ON DELETE SET NULL,
  
  -- Metadados
  slug TEXT,
  status TEXT DEFAULT 'draft',
  tags JSONB DEFAULT '[]'::jsonb,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_forms_created ON forms(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_forms_completion_page ON forms(completion_page_id);
CREATE INDEX IF NOT EXISTS idx_forms_status ON forms(status);

-- Submissões de Formulários
CREATE TABLE IF NOT EXISTS form_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id UUID REFERENCES forms(id) ON DELETE CASCADE,
  
  -- Respostas e pontuação
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  total_score INTEGER NOT NULL DEFAULT 0,
  passed BOOLEAN NOT NULL DEFAULT false,
  
  -- Dados de contato
  contact_name TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  contact_cpf TEXT,
  
  -- Timestamp
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_form_submissions_form ON form_submissions(form_id);
CREATE INDEX IF NOT EXISTS idx_form_submissions_created ON form_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_submissions_phone ON form_submissions(contact_phone);
CREATE INDEX IF NOT EXISTS idx_form_submissions_cpf ON form_submissions(contact_cpf);
CREATE INDEX IF NOT EXISTS idx_form_submissions_passed ON form_submissions(passed);

-- Templates Reutilizáveis de Formulários
CREATE TABLE IF NOT EXISTS form_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  design_config JSONB NOT NULL,
  questions JSONB NOT NULL,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_form_templates_created ON form_templates(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_form_templates_default ON form_templates(is_default);

-- =====================================================
-- 3. PRODUTO TABLES (Gestão de Produtos)
-- =====================================================

-- Produtos
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image TEXT,
  barcode TEXT UNIQUE,
  reference TEXT,
  description TEXT NOT NULL,
  number TEXT,
  color TEXT,
  category TEXT,
  subcategory TEXT,
  price NUMERIC(10,2),
  stock INTEGER DEFAULT 0,
  supplier TEXT,
  weight TEXT,
  gold_plating_millesimal TEXT,
  purchase_cost NUMERIC(10,2),
  gold_plating_cost NUMERIC(10,2),
  rhodium_plating_cost NUMERIC(10,2),
  silver_plating_cost NUMERIC(10,2),
  varnish_cost NUMERIC(10,2),
  labor_cost NUMERIC(10,2),
  wholesale_price NUMERIC(10,2),
  nfe_data TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_barcode ON products(barcode);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_supplier ON products(supplier);

-- Fornecedores
CREATE TABLE IF NOT EXISTS suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  cpf_cnpj TEXT UNIQUE,
  razao_social TEXT,
  inscricao_estadual TEXT,
  referencia TEXT,
  endereco TEXT,
  numero TEXT,
  bairro TEXT,
  cidade TEXT NOT NULL,
  uf TEXT NOT NULL,
  cep TEXT,
  pais TEXT,
  nome_contato TEXT,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  telefone2 TEXT,
  whatsapp TEXT,
  observacoes TEXT
);

CREATE INDEX IF NOT EXISTS idx_suppliers_cpf_cnpj ON suppliers(cpf_cnpj);
CREATE INDEX IF NOT EXISTS idx_suppliers_nome ON suppliers(nome);

-- Revendedores
CREATE TABLE IF NOT EXISTS resellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  cpf TEXT UNIQUE,
  telefone TEXT NOT NULL,
  email TEXT NOT NULL,
  tipo TEXT NOT NULL,
  nivel TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_resellers_cpf ON resellers(cpf);
CREATE INDEX IF NOT EXISTS idx_resellers_nome ON resellers(nome);

-- Categorias de Produtos
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT UNIQUE NOT NULL,
  etiqueta TEXT,
  etiqueta_customizada TEXT,
  produtos_vinculados INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_categories_nome ON categories(nome);

-- Fila de Impressão
CREATE TABLE IF NOT EXISTS print_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product JSONB NOT NULL,
  quantity INTEGER NOT NULL,
  parcelas INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_print_queue_created ON print_queue(created_at DESC);

-- =====================================================
-- 4. BILLING TABLE (Faturamento - Upload de Arquivos)
-- =====================================================

-- Arquivos (Recibos, Notas Fiscais, etc)
CREATE TABLE IF NOT EXISTS files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_type TEXT,
  file_size BIGINT,
  upload_date TIMESTAMPTZ DEFAULT NOW(),
  category TEXT,
  tenant_id TEXT,
  client_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_files_client ON files(client_id);
CREATE INDEX IF NOT EXISTS idx_files_category ON files(category);
CREATE INDEX IF NOT EXISTS idx_files_upload_date ON files(upload_date DESC);

-- =====================================================
-- 5. DASHBOARD TABLE (Legacy - Compatibilidade)
-- =====================================================

-- Dashboard Completo V5 (Mantido para compatibilidade)
CREATE TABLE IF NOT EXISTS dashboard_completo_v5_base (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT,
  email TEXT,
  telefone TEXT,
  status TEXT,
  ultimo_contato TIMESTAMPTZ,
  valor_total NUMERIC(10,2),
  tags TEXT[],
  observacoes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_dashboard_nome ON dashboard_completo_v5_base(nome);
CREATE INDEX IF NOT EXISTS idx_dashboard_ultimo_contato ON dashboard_completo_v5_base(ultimo_contato DESC);
CREATE INDEX IF NOT EXISTS idx_dashboard_status ON dashboard_completo_v5_base(status);

-- =====================================================
-- 6. FUNÇÕES ÚTEIS
-- =====================================================

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_forms_updated_at BEFORE UPDATE ON forms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_completion_pages_updated_at BEFORE UPDATE ON completion_pages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_form_templates_updated_at BEFORE UPDATE ON form_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_dashboard_updated_at BEFORE UPDATE ON dashboard_completo_v5_base
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 7. ROW LEVEL SECURITY (RLS) - CONFIGURAÇÃO COMPLETA
-- =====================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE workspace_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_databases ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE completion_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE resellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE print_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE dashboard_completo_v5_base ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso completo (modo desenvolvimento/produção com anon key)
CREATE POLICY "Allow anon access" ON workspace_pages FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON workspace_databases FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON workspace_boards FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON forms FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON form_submissions FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON completion_pages FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON form_templates FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON products FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON suppliers FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON resellers FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON categories FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON print_queue FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON files FOR ALL USING (true);
CREATE POLICY "Allow anon access" ON dashboard_completo_v5_base FOR ALL USING (true);

-- =====================================================
-- FINALIZAÇÃO - VERIFICAÇÃO
-- =====================================================

-- Verificar se todas as tabelas foram criadas
DO $$
DECLARE
  table_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO table_count
  FROM information_schema.tables
  WHERE table_schema = 'public'
  AND table_name IN (
    'workspace_pages', 'workspace_databases', 'workspace_boards',
    'forms', 'form_submissions', 'completion_pages', 'form_templates',
    'products', 'suppliers', 'resellers', 'categories', 'print_queue',
    'files',
    'dashboard_completo_v5_base'
  );
  
  RAISE NOTICE '✅ Schema criado com sucesso! % de 14 tabelas encontradas.', table_count;
  
  IF table_count = 14 THEN
    RAISE NOTICE '🎉 PERFEITO! Todas as 14 tabelas foram criadas com sucesso!';
  ELSE
    RAISE WARNING '⚠️ ATENÇÃO: Esperado 14 tabelas, encontrado %', table_count;
  END IF;
END $$;
```

---

## Configurações Avançadas

### 🔐 Row Level Security (RLS)

**O que é**: Sistema de segurança do Supabase que controla acesso linha por linha.

**Status Atual**: HABILITADO em todas as tabelas com política de acesso total.

**Política Atual**:
```sql
CREATE POLICY "Allow anon access" ON [tabela] FOR ALL USING (true);
```

**Significado**: Permite acesso total usando a chave anônima (anon key).

### ⚡ Otimizações de Performance

**Índices Críticos**:
1. **Workspace**: `client_id` para multi-tenancy
2. **Forms**: `created_at`, `status`, `completion_page_id`
3. **Submissions**: `form_id`, `phone`, `cpf`, `passed`
4. **Products**: `barcode`, `category`, `supplier`

### 🔄 Triggers Automáticos

**Função `update_updated_at_column()`**:
- Atualiza automaticamente o campo `updated_at`
- Ativado em: forms, completion_pages, form_templates, dashboard

---

## Checklist de Verificação

### ✅ Passo 1: Criar Supabase
- [ ] Criar novo projeto no Supabase
- [ ] Anotar **URL** do projeto
- [ ] Anotar **Anon Key** (chave pública)
- [ ] Anotar **Service Role Key** (chave privada - NUNCA expor)

### ✅ Passo 2: Executar SQL
- [ ] Abrir **SQL Editor** no Supabase
- [ ] Copiar TODO o código SQL deste documento
- [ ] Colar e executar (Run)
- [ ] Verificar mensagem de sucesso (14 tabelas)

### ✅ Passo 3: Verificar Tabelas
- [ ] Abrir **Table Editor**
- [ ] Confirmar presença de todas as 14 tabelas
- [ ] Verificar estrutura de cada tabela
- [ ] Conferir índices criados

### ✅ Passo 4: Testar RLS
- [ ] Verificar que RLS está habilitado
- [ ] Confirmar políticas de acesso
- [ ] Testar inserção de dados via anon key

### ✅ Passo 5: Configurar na Aplicação
- [ ] Acessar `/configuracoes` na plataforma
- [ ] Inserir URL do Supabase
- [ ] Inserir Anon Key
- [ ] Clicar em "Salvar e Testar Conexão"
- [ ] Verificar status ✅ de todas as 12 tabelas

### ✅ Passo 6: Teste End-to-End
- [ ] Criar um formulário de teste
- [ ] Personalizar cores e design
- [ ] Publicar formulário
- [ ] Enviar uma submission
- [ ] Verificar dados no Supabase Table Editor
- [ ] Confirmar sincronização bidirecional

---

## 🚨 Problemas Comuns e Soluções

### Erro: "Tabela já existe"

**Solução**: Use `IF NOT EXISTS` (já incluído no script).

---

### Erro: "Foreign key violation"

**Causa**: Tentativa de deletar registro com dependências.

**Solução**: Verifique `ON DELETE CASCADE` e `ON DELETE SET NULL`.

---

### Workspace mostra 0 páginas

**Causa**: Timestamps `created_at`/`updated_at` como BIGINT.

**Solução**: Usar Unix timestamp em milissegundos (JavaScript: `Date.now()`).

---

### Submissions não aparecem

**Causa**: Campo `contact_cpf` ausente.

**Solução**: Executar script de migração:

```sql
-- Adicionar coluna CPF se não existir
ALTER TABLE form_submissions ADD COLUMN IF NOT EXISTS contact_cpf TEXT;
CREATE INDEX IF NOT EXISTS idx_form_submissions_cpf ON form_submissions(contact_cpf);
```

---

## 📊 Resumo Final

### Total de Componentes

| Componente | Quantidade |
|------------|-----------|
| Tabelas | 14 |
| Índices | 32 |
| Funções | 1 |
| Triggers | 4 |
| Policies (RLS) | 14 |

### Espaço Estimado

**Por cliente**: ~50MB inicialmente
**Com uso**: 100MB - 500MB (dependendo de uploads)

### Manutenção

**Backups**: Automáticos pelo Supabase (conforme plano)
**Migrations**: Não necessário - use sempre o SQL completo
**Updates**: Adicionar colunas via `ALTER TABLE`

---

## 🎯 Próximos Passos

1. **Criar projeto Supabase para cada cliente**
2. **Executar este SQL completo**
3. **Configurar credenciais na aplicação**
4. **Testar todas as funcionalidades**
5. **Treinar cliente no uso básico**
6. **Documentar personaliz ações específicas**

---

## 📞 Suporte

**Documentação Completa**: Veja arquivo `SUPABASE_TABLES_MAPPING.md`

**Logs de Sincronização**: Verificar console do navegador (F12)

**Teste de Conexão**: `/configuracoes` → Botão "Testar Conexão"

---

## ⚠️ AVISOS IMPORTANTES

1. **NUNCA** compartilhe a **Service Role Key**
2. **SEMPRE** use HTTPS em produção
3. **BACKUP** regular dos dados críticos
4. **MONITORE** uso do storage (limite do plano)
5. **VERIFIQUE** limites de banda do Supabase
6. **TESTE** em ambiente de desenvolvimento primeiro

---

**Versão do Documento**: 1.0
**Data**: Novembro 2025
**Compatível com**: ExecutiveAI Pro v5+
