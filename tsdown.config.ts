import { defineConfig, type UserConfig } from "tsdown";

const entryPoints: Record<string, string> = {
  "flaedi.full": "src/index.ts",
  "flaedi.core": "src/index.core.ts",
  easing: "src/easing.ts",
  animate: "src/animate.ts",
  tween: "src/tween.ts",
};

export default defineConfig(
  Object.entries(entryPoints).map(([key, entry]) => ({
    entry: {
      [key]: entry,
    },
    platform: "browser",
    format: ["esm"],
    target: "es2022",
    dts: true,
    treeshake: true,
    outDir: "bundles",
    inputOptions: {
      experimental: {
        attachDebugInfo: "none",
      },
    },
    define: {
      "typeof window": JSON.stringify("object")
    }
  })) as UserConfig,
);
