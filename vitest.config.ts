import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@cora/sdk": path.resolve(__dirname, "src/sdk-shim.ts")
    }
  },
  test: {
    environment: "node"
  }
});
