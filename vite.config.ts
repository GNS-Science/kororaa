import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import relay from "vite-plugin-relay";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [relay, react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "@testing-library/jest-dom",
    server: {
      deps: {
        inline: ["@gns-science/toshi-nest", "react-leaflet-fullscreen-plugin", "leaflet"],
      },
    },
    deps: {
      optimizer: {
        client: {
          include: ["@gns-science/toshi-nest", "react-leaflet-fullscreen-plugin", "leaflet"],
        },
      },
    },
    // css: {
    //   include: /.+/,
    // },
  },
  build: {
    sourcemap: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  assetsInclude: ["**/*.md"],
  optimizeDeps: {
    include: ["@gns-science/toshi-nest", "react-leaflet-fullscreen-plugin", "leaflet", "react-relay", "relay-runtime"],
  },
});
