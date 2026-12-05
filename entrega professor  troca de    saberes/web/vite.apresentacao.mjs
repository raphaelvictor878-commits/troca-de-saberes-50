import { defineConfig } from "vite";

export default defineConfig({
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    allowedHosts: [".trycloudflare.com"],
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8080",
        changeOrigin: true,
        configure(proxy) {
          proxy.on("proxyReq", (outgoing, incoming) => {
            const origin = incoming.headers.origin;
            const host = incoming.headers.host;
            if (origin === `https://${host}` || origin === `http://${host}`) {
              outgoing.removeHeader("origin");
            }
          });
        }
      }
    }
  }
});
