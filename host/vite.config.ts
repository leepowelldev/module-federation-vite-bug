import { federation } from "@module-federation/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    server: {
      origin: "http://localhost:5000",
      port: 5000,
    },
    base: "http://localhost:5000/",
    plugins: [
      react(),
      federation({
        name: "host",
        remotes: {
          remote: {
            name: "remote",
            type: "module",
            entry: "http://localhost:5001/remoteEntry.js",
          },
        },
        manifest: true,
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
