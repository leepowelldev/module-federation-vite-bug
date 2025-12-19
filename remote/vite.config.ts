import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    server: {
      origin: "http://localhost:5001",
      port: 5001,
    },
    base: "http://localhost:5001/",
    plugins: [
      react(),
      federation({
        name: "remote",
        filename: "remoteEntry.js",
        manifest: true,
        exposes: {
          "./app": "./src/app.tsx",
        },
        shared: {
          react: {
            singleton: true,
          },
          "react-dom": {
            singleton: true,
          },
        },
      }),
    ],
  };
});
