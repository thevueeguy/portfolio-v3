import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // React Three Fiber mutates Three.js objects inside useFrame by design
    // (no re-render per frame), and builds callback refs during render.
    // The React Compiler rules read both as bugs, so they're off for 3D only.
    files: ["src/worlds/*/three/**"],
    rules: { "react-hooks/immutability": "off", "react-hooks/refs": "off" },
  },
  {
    // Build-time Node scripts (stills, share images) are plain CommonJS.
    files: ["scripts/**/*.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
