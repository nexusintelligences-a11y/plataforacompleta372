// vite.config.ts
import { defineConfig } from "file:///home/runner/workspace/node_modules/vite/dist/node/index.js";
import react from "file:///home/runner/workspace/node_modules/@vitejs/plugin-react-swc/index.js";
import path from "path";
import { componentTagger } from "file:///home/runner/workspace/node_modules/lovable-tagger/dist/index.js";
import tsconfigPaths from "file:///home/runner/workspace/node_modules/vite-tsconfig-paths/dist/index.js";
var __vite_injected_original_dirname = "/home/runner/workspace";
var vite_config_default = defineConfig(({ mode }) => ({
  root: ".",
  publicDir: "public",
  define: {
    // ===== SUPABASE CONFIGURATION (RUNTIME, NÃO BUILD-TIME) =====
    // 
    // IMPORTANTE: Estas variáveis PODEM estar vazias propositalmente!
    // 
    // O frontend agora busca credenciais Supabase via API em RUNTIME:
    // - GET /api/config/supabase (não-autenticado, rate-limited)
    // - Credenciais armazenadas em PostgreSQL (tabela app_settings)
    // - Elimina dependência de Secrets durante build
    // 
    // Prioridades (ver src/lib/supabase.ts):
    // 1. API backend (runtime) - PostgreSQL app_settings
    // 2. Variáveis de ambiente (fallback durante migração)
    // 3. localStorage (fallback legado)
    // 
    // É SEGURO deixar vazio - aplicação funciona com graceful degradation
    "import.meta.env.REACT_APP_SUPABASE_URL": JSON.stringify(
      process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL || ""
    ),
    "import.meta.env.REACT_APP_SUPABASE_ANON_KEY": JSON.stringify(
      process.env.SUPABASE_ANON_KEY || process.env.REACT_APP_SUPABASE_ANON_KEY || ""
    )
  },
  optimizeDeps: {
    exclude: ["whatsapp"]
  },
  server: {
    host: "0.0.0.0",
    port: parseInt(process.env.PORT || "5000", 10),
    strictPort: false,
    allowedHosts: true,
    hmr: process.env.REPLIT_DEV_DOMAIN ? {
      protocol: "wss",
      host: process.env.REPLIT_DEV_DOMAIN,
      clientPort: 443
    } : true,
    proxy: {}
  },
  build: {
    // Otimizações de build para performance
    target: "esnext",
    minify: "esbuild",
    sourcemap: mode === "development",
    rollupOptions: {
      input: {
        main: path.resolve(__vite_injected_original_dirname, "index.html")
      },
      output: {
        // Code splitting para melhor cache
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "ui-vendor": ["@radix-ui/react-dialog", "@radix-ui/react-dropdown-menu", "@radix-ui/react-select"]
          // Removido platform chunks - React.lazy() já faz o code splitting automaticamente
        }
      }
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 1e3
  },
  plugins: [tsconfigPaths(), react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "./src"),
      "@assets": path.resolve(__vite_injected_original_dirname, "./attached_assets")
    }
  }
}));
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvaG9tZS9ydW5uZXIvd29ya3NwYWNlXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS9ydW5uZXIvd29ya3NwYWNlL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9ob21lL3J1bm5lci93b3Jrc3BhY2Uvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xuaW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdC1zd2NcIjtcbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCI7XG5pbXBvcnQgeyBjb21wb25lbnRUYWdnZXIgfSBmcm9tIFwibG92YWJsZS10YWdnZXJcIjtcbmltcG9ydCB0c2NvbmZpZ1BhdGhzIGZyb20gJ3ZpdGUtdHNjb25maWctcGF0aHMnO1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IG1vZGUgfSkgPT4gKHtcbiAgcm9vdDogJy4nLFxuICBwdWJsaWNEaXI6ICdwdWJsaWMnLFxuICBkZWZpbmU6IHtcbiAgICAvLyA9PT09PSBTVVBBQkFTRSBDT05GSUdVUkFUSU9OIChSVU5USU1FLCBOXHUwMEMzTyBCVUlMRC1USU1FKSA9PT09PVxuICAgIC8vIFxuICAgIC8vIElNUE9SVEFOVEU6IEVzdGFzIHZhcmlcdTAwRTF2ZWlzIFBPREVNIGVzdGFyIHZhemlhcyBwcm9wb3NpdGFsbWVudGUhXG4gICAgLy8gXG4gICAgLy8gTyBmcm9udGVuZCBhZ29yYSBidXNjYSBjcmVkZW5jaWFpcyBTdXBhYmFzZSB2aWEgQVBJIGVtIFJVTlRJTUU6XG4gICAgLy8gLSBHRVQgL2FwaS9jb25maWcvc3VwYWJhc2UgKG5cdTAwRTNvLWF1dGVudGljYWRvLCByYXRlLWxpbWl0ZWQpXG4gICAgLy8gLSBDcmVkZW5jaWFpcyBhcm1hemVuYWRhcyBlbSBQb3N0Z3JlU1FMICh0YWJlbGEgYXBwX3NldHRpbmdzKVxuICAgIC8vIC0gRWxpbWluYSBkZXBlbmRcdTAwRUFuY2lhIGRlIFNlY3JldHMgZHVyYW50ZSBidWlsZFxuICAgIC8vIFxuICAgIC8vIFByaW9yaWRhZGVzICh2ZXIgc3JjL2xpYi9zdXBhYmFzZS50cyk6XG4gICAgLy8gMS4gQVBJIGJhY2tlbmQgKHJ1bnRpbWUpIC0gUG9zdGdyZVNRTCBhcHBfc2V0dGluZ3NcbiAgICAvLyAyLiBWYXJpXHUwMEUxdmVpcyBkZSBhbWJpZW50ZSAoZmFsbGJhY2sgZHVyYW50ZSBtaWdyYVx1MDBFN1x1MDBFM28pXG4gICAgLy8gMy4gbG9jYWxTdG9yYWdlIChmYWxsYmFjayBsZWdhZG8pXG4gICAgLy8gXG4gICAgLy8gXHUwMEM5IFNFR1VSTyBkZWl4YXIgdmF6aW8gLSBhcGxpY2FcdTAwRTdcdTAwRTNvIGZ1bmNpb25hIGNvbSBncmFjZWZ1bCBkZWdyYWRhdGlvblxuICAgICdpbXBvcnQubWV0YS5lbnYuUkVBQ1RfQVBQX1NVUEFCQVNFX1VSTCc6IEpTT04uc3RyaW5naWZ5KFxuICAgICAgcHJvY2Vzcy5lbnYuU1VQQUJBU0VfVVJMIHx8IHByb2Nlc3MuZW52LlJFQUNUX0FQUF9TVVBBQkFTRV9VUkwgfHwgJydcbiAgICApLFxuICAgICdpbXBvcnQubWV0YS5lbnYuUkVBQ1RfQVBQX1NVUEFCQVNFX0FOT05fS0VZJzogSlNPTi5zdHJpbmdpZnkoXG4gICAgICBwcm9jZXNzLmVudi5TVVBBQkFTRV9BTk9OX0tFWSB8fCBwcm9jZXNzLmVudi5SRUFDVF9BUFBfU1VQQUJBU0VfQU5PTl9LRVkgfHwgJydcbiAgICApLFxuICB9LFxuICBvcHRpbWl6ZURlcHM6IHtcbiAgICBleGNsdWRlOiBbJ3doYXRzYXBwJ10sXG4gIH0sXG4gIHNlcnZlcjoge1xuICAgIGhvc3Q6IFwiMC4wLjAuMFwiLFxuICAgIHBvcnQ6IHBhcnNlSW50KHByb2Nlc3MuZW52LlBPUlQgfHwgJzUwMDAnLCAxMCksXG4gICAgc3RyaWN0UG9ydDogZmFsc2UsXG4gICAgYWxsb3dlZEhvc3RzOiB0cnVlLFxuICAgIGhtcjogcHJvY2Vzcy5lbnYuUkVQTElUX0RFVl9ET01BSU4gPyB7XG4gICAgICBwcm90b2NvbDogJ3dzcycsXG4gICAgICBob3N0OiBwcm9jZXNzLmVudi5SRVBMSVRfREVWX0RPTUFJTixcbiAgICAgIGNsaWVudFBvcnQ6IDQ0MyxcbiAgICB9IDogdHJ1ZSxcbiAgICBwcm94eToge30sXG4gIH0sXG4gIGJ1aWxkOiB7XG4gICAgLy8gT3RpbWl6YVx1MDBFN1x1MDBGNWVzIGRlIGJ1aWxkIHBhcmEgcGVyZm9ybWFuY2VcbiAgICB0YXJnZXQ6ICdlc25leHQnLFxuICAgIG1pbmlmeTogJ2VzYnVpbGQnLFxuICAgIHNvdXJjZW1hcDogbW9kZSA9PT0gJ2RldmVsb3BtZW50JyxcbiAgICByb2xsdXBPcHRpb25zOiB7XG4gICAgICBpbnB1dDoge1xuICAgICAgICBtYWluOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnaW5kZXguaHRtbCcpLFxuICAgICAgfSxcbiAgICAgIG91dHB1dDoge1xuICAgICAgICAvLyBDb2RlIHNwbGl0dGluZyBwYXJhIG1lbGhvciBjYWNoZVxuICAgICAgICBtYW51YWxDaHVua3M6IHtcbiAgICAgICAgICAncmVhY3QtdmVuZG9yJzogWydyZWFjdCcsICdyZWFjdC1kb20nLCAncmVhY3Qtcm91dGVyLWRvbSddLFxuICAgICAgICAgICd1aS12ZW5kb3InOiBbJ0ByYWRpeC11aS9yZWFjdC1kaWFsb2cnLCAnQHJhZGl4LXVpL3JlYWN0LWRyb3Bkb3duLW1lbnUnLCAnQHJhZGl4LXVpL3JlYWN0LXNlbGVjdCddLFxuICAgICAgICAgIC8vIFJlbW92aWRvIHBsYXRmb3JtIGNodW5rcyAtIFJlYWN0LmxhenkoKSBqXHUwMEUxIGZheiBvIGNvZGUgc3BsaXR0aW5nIGF1dG9tYXRpY2FtZW50ZVxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICAgIC8vIENodW5rIHNpemUgd2FybmluZ3NcbiAgICBjaHVua1NpemVXYXJuaW5nTGltaXQ6IDEwMDAsXG4gIH0sXG4gIHBsdWdpbnM6IFt0c2NvbmZpZ1BhdGhzKCksIHJlYWN0KCksIG1vZGUgPT09IFwiZGV2ZWxvcG1lbnRcIiAmJiBjb21wb25lbnRUYWdnZXIoKV0uZmlsdGVyKEJvb2xlYW4pLFxuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IHtcbiAgICAgIFwiQFwiOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCBcIi4vc3JjXCIpLFxuICAgICAgXCJAYXNzZXRzXCI6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi9hdHRhY2hlZF9hc3NldHNcIiksXG4gICAgfSxcbiAgfSxcbn0pKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBb1AsU0FBUyxvQkFBb0I7QUFDalIsT0FBTyxXQUFXO0FBQ2xCLE9BQU8sVUFBVTtBQUNqQixTQUFTLHVCQUF1QjtBQUNoQyxPQUFPLG1CQUFtQjtBQUoxQixJQUFNLG1DQUFtQztBQU96QyxJQUFPLHNCQUFRLGFBQWEsQ0FBQyxFQUFFLEtBQUssT0FBTztBQUFBLEVBQ3pDLE1BQU07QUFBQSxFQUNOLFdBQVc7QUFBQSxFQUNYLFFBQVE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQWdCTiwwQ0FBMEMsS0FBSztBQUFBLE1BQzdDLFFBQVEsSUFBSSxnQkFBZ0IsUUFBUSxJQUFJLDBCQUEwQjtBQUFBLElBQ3BFO0FBQUEsSUFDQSwrQ0FBK0MsS0FBSztBQUFBLE1BQ2xELFFBQVEsSUFBSSxxQkFBcUIsUUFBUSxJQUFJLCtCQUErQjtBQUFBLElBQzlFO0FBQUEsRUFDRjtBQUFBLEVBQ0EsY0FBYztBQUFBLElBQ1osU0FBUyxDQUFDLFVBQVU7QUFBQSxFQUN0QjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sTUFBTTtBQUFBLElBQ04sTUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRLFFBQVEsRUFBRTtBQUFBLElBQzdDLFlBQVk7QUFBQSxJQUNaLGNBQWM7QUFBQSxJQUNkLEtBQUssUUFBUSxJQUFJLG9CQUFvQjtBQUFBLE1BQ25DLFVBQVU7QUFBQSxNQUNWLE1BQU0sUUFBUSxJQUFJO0FBQUEsTUFDbEIsWUFBWTtBQUFBLElBQ2QsSUFBSTtBQUFBLElBQ0osT0FBTyxDQUFDO0FBQUEsRUFDVjtBQUFBLEVBQ0EsT0FBTztBQUFBO0FBQUEsSUFFTCxRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixXQUFXLFNBQVM7QUFBQSxJQUNwQixlQUFlO0FBQUEsTUFDYixPQUFPO0FBQUEsUUFDTCxNQUFNLEtBQUssUUFBUSxrQ0FBVyxZQUFZO0FBQUEsTUFDNUM7QUFBQSxNQUNBLFFBQVE7QUFBQTtBQUFBLFFBRU4sY0FBYztBQUFBLFVBQ1osZ0JBQWdCLENBQUMsU0FBUyxhQUFhLGtCQUFrQjtBQUFBLFVBQ3pELGFBQWEsQ0FBQywwQkFBMEIsaUNBQWlDLHdCQUF3QjtBQUFBO0FBQUEsUUFFbkc7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBO0FBQUEsSUFFQSx1QkFBdUI7QUFBQSxFQUN6QjtBQUFBLEVBQ0EsU0FBUyxDQUFDLGNBQWMsR0FBRyxNQUFNLEdBQUcsU0FBUyxpQkFBaUIsZ0JBQWdCLENBQUMsRUFBRSxPQUFPLE9BQU87QUFBQSxFQUMvRixTQUFTO0FBQUEsSUFDUCxPQUFPO0FBQUEsTUFDTCxLQUFLLEtBQUssUUFBUSxrQ0FBVyxPQUFPO0FBQUEsTUFDcEMsV0FBVyxLQUFLLFFBQVEsa0NBQVcsbUJBQW1CO0FBQUEsSUFDeEQ7QUFBQSxFQUNGO0FBQ0YsRUFBRTsiLAogICJuYW1lcyI6IFtdCn0K
