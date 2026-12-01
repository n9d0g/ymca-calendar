import { defineConfig } from "vite-plus";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
  },
  fmt: {
    // VirtuaGym's pages as captured: the tests compare against them byte for byte.
    ignorePatterns: ["fixtures/**"],
  },
  // The pre-commit hook (.vite-hooks/pre-commit) fixes what it can in staged files.
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
