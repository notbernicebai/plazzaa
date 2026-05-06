import path from "node:path"

import { defineConfig } from "vite"
import legacy from "@vitejs/plugin-legacy"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import packageJson from "./package.json"
import svgr from "vite-plugin-svgr"
import basicSsl from "@vitejs/plugin-basic-ssl"

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",
    allowedHosts: ["jupiter"],
    port: 5173,
    strictPort: true,
  },
  plugins: [
    svgr(),
    react(),
    tailwindcss(),
    legacy({
      targets: ["defaults", "not IE 11"],
    }),
    basicSsl(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify(packageJson.version),
    __APP_CODENAME__: JSON.stringify(packageJson.codename),
  },
})
