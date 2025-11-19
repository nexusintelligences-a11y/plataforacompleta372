# ExecutiveAI Pro - Replit Configuration

## Overview
ExecutiveAI Pro is a full-stack Business Management SaaS Platform designed to centralize and automate key business operations. Its core purpose is to provide businesses with an integrated suite of tools including an executive dashboard, advanced workspace features, and critical third-party integrations to streamline management and communication. The platform features real-time metrics, WhatsApp Business integration, a Notion-style workspace, biometric authentication, Google Calendar synchronization, banking integration, and PWA support with push notifications, all built on a multi-tenant architecture.

## Recent Changes

### November 19, 2025 - Multi-Tenant Credential Isolation VERIFIED
**Status:** ✅ 100% COMPLETE - All integration credentials are completely isolated per tenant/dashboard.

**Exhaustive Testing Results:**
1. **Schema Validation:** Confirmed all 10 configuration tables have `tenant_id` (TEXT, NOT NULL):
   - supabase_config, pluggy_config, n8n_config, google_calendar_config, redis_config
   - sentry_config, resend_config, cloudflare_config, better_stack_config, evolution_api_config

2. **Authentication Flow Verified:**
   - JWT tokens properly include `tenant_id` from database user record
   - Middleware correctly extracts `tenant_id` from JWT and adds to `req.user`
   - All credential save/update/delete operations use `tenant_id` from authenticated user

3. **Database Isolation Tests (100% Success):**
   - ✅ Created credentials for 2 different tenants (tenant_A and tenant_B)
   - ✅ Query filtering: Each tenant sees ONLY their own credentials
   - ✅ DELETE isolation: Deleting tenant_A credentials does NOT affect tenant_B
   - ✅ UPDATE isolation: Updating tenant_A credentials does NOT affect tenant_B
   - ✅ Tested across multiple integration types (Supabase, Evolution API, Google Calendar)

4. **Practical Multi-User Simulation:**
   - Created 2 users with different tenants:
     * User 1: daviemericko@gmail.com (tenant_x5LC059A) - Password: 230723Davi#
     * User 2: maria@teste.com (tenant_5KgD8HRw) - Password: teste123
   - Simulated each user saving different Supabase credentials
   - Confirmed User 1 updates do NOT affect User 2 credentials
   - Each dashboard maintains completely independent credentials

**Conclusion:** Every tenant/dashboard can configure completely independent credentials for ALL integrations (Supabase, Evolution API, Redis, Google Calendar, Pluggy, n8n, Sentry, Resend, Cloudflare, Better Stack). No credential sharing or interference between tenants.

## Replit Import Status
**Status:** ⚠️ Import completed on November 19, 2025 - Manual troubleshooting required
**Node.js:** 20.x installed and all dependencies successfully installed with --legacy-peer-deps
**Database:** ✅ PostgreSQL schema pushed successfully with all tables using `npx drizzle-kit push --force`
**Configuration:** ⚠️ Needs completion:
  - Database tables created successfully
  - Dependencies installed
  - Workflow configured but failing to start
**Workflow:** ⚠️ Configured on port 5000 (bash start.sh with NODE_OPTIONS="--max-old-space-size=4096")
**Known Issues:**
  - Server starts and binds to port 5000 successfully
  - Vite development server initialization appears to be causing crashes
  - Vite build command crashes with "Bus error (core dumped)"
  - Issue appears to be related to Vite dependency optimization on first run
**Vite Configuration:** ✅ Properly configured with:
  - `host: "0.0.0.0"` for correct binding
  - `allowedHosts: true` for Replit proxy compatibility
  - HMR configured for Replit environment
  - Increased timeout from 30s to 120s in server/vite.ts
**Server Status:** ⚠️ Server starts but crashes during Vite initialization

**Integration Status (all optional):**
  - Supabase: Not configured (expected) - App runs in local PostgreSQL mode
  - Redis: Not configured - Using in-memory cache fallback
  - Sentry: Not configured - Monitoring disabled
  - Resend: Not configured - Email features disabled

**Troubleshooting Steps for User:**
1. Try manually starting the server: `bash start.sh`
2. If Vite crashes, try clearing caches: `rm -rf node_modules/.vite && rm -rf dist`
3. Reinstall dependencies if needed: `rm -rf node_modules && npm install --legacy-peer-deps`
4. The server initialization logs show "serving on port 5000" which indicates Express starts successfully
5. The crash appears to happen during Vite middleware initialization - check for memory issues or Vite dependency conflicts

**Note:** Supabase warning messages in logs are expected and intentional. The application is designed to work in two modes:
1. With Supabase (for advanced form synchronization)
2. Without Supabase (local PostgreSQL only - current mode)

## User Preferences
- All configurations should be done through the web interface at `/configuracoes`
- Execute `npm run backup:config` ANTES de exportar para GitHub
- Execute `npm run restore:config` DEPOIS de importar do GitHub
- **SEMPRE** execute `npm run check:secrets` após importar do GitHub
- **SEMPRE** configure os secrets críticos (DataCorp e Supabase Master) manualmente após importação
- Consulte `CHECKLIST_SECRETS_CRITICOS.md` para lista completa de secrets obrigatórios
- No changes to integration configurations or data preservation systems

### Creating New Users / Dashboards
- Use `npm run usuario:criar` to create new users/tenants
- Only requires: Name, Email, and Password (min 6 characters)
- Passwords are automatically hashed with bcrypt (10 rounds)
- Each user gets: unique User ID, Client ID, Tenant ID
- Authentication searches database first, falls back to environment variables
- See `CRIAR_USUARIO.md` for complete guide

## System Architecture
The application features a full-stack architecture with a clear separation between frontend and backend.

**Frontend:**
-   **Frameworks:** React 18 with TypeScript and Vite.
-   **Styling:** Tailwind CSS, Radix UI, and Shadcn/ui for a modern and responsive user interface.
-   **State Management & Routing:** React Query (TanStack) for data fetching and caching, React Router DOM for main routing, Wouter for sub-application routing.
-   **UI/UX:** Professional appearance, biometric support, clean layout, PWA support, and push notifications. Automatically detects mobile vs desktop for appropriate UI rendering.

**Backend:**
-   **Framework:** Express.js with TypeScript.
-   **Database:** PostgreSQL, managed with Drizzle ORM.
-   **Authentication:** JWT and session-based authentication.
-   **Architecture:** Multi-tenant design.
-   **Core Features:** Robust authentication, database connectivity, background job queues, rate limiting, and file upload support.
-   **Integrated Server:** Uses Vite middleware in development mode to serve both frontend and backend from a single port.
-   **Forms/Formulários System:** Handled by `server/routes/formularios-complete.ts`, integrating with Supabase for forms and submissions. Data flow prioritizes Supabase, falling back to local PostgreSQL if not configured.

**Deployment & Development:**
-   **Replit Environment:** Node.js 20, utilizing Replit's built-in PostgreSQL.
-   **Workflow:** `npm run dev` for development, `npm run build:prod` and `npx tsx server/index.ts` for production.
-   **Database Management:** Drizzle ORM for schema synchronization (`npm run db:push`).

**Database Schema:**
The database schema fully replicates Supabase documentation with 14 main tables, including:
-   **WORKSPACE:** `workspace_pages`, `workspace_databases`, `workspace_boards`
-   **FORMULÁRIOS:** `completion_pages`, `forms`, `form_submissions`, `form_templates`
-   **PRODUTO:** `products`, `suppliers`, `resellers`, `categories`, `print_queue`
-   **FATURAMENTO:** `files`
-   **DASHBOARD:** `dashboard_completo_v5_base`
All tables include proper indexes for performance and UNIQUE constraints for data integrity.

## External Dependencies

### Critical (Always Configure After Import):
-   **DataCorp API:** For CPF consultation (credentials: TOKEN_ID, CHAVE_TOKEN, ENCRYPTION_KEY).
-   **Supabase Master:** For storing CPF consultation data (credentials: VITE_SUPABASE_MASTER_URL, VITE_SUPABASE_MASTER_ANON_KEY, SUPABASE_MASTER_URL, SUPABASE_MASTER_SERVICE_ROLE_KEY).

### Auto-Configured:
-   **JWT_SECRET:** Auto-generated by `start.sh` if not provided.
-   **SESSION_SECRET & DATABASE_URL:** Auto-configured by Replit.

### Optional Integrations:
-   **Redis:** Recommended for performance, provides intelligent caching. Falls back to in-memory cache if not configured.
-   **Supabase (Formulários):** For synchronizing and storing form data, workspace pages, and boards.
-   **Evolution API:** For WhatsApp Business integration.
-   **Google Calendar API:** For synchronizing calendar events.
-   **Pluggy Banking:** Integrates with over 200 Brazilian banks.
-   **Sentry:** For error monitoring.
-   **Resend:** For email delivery.