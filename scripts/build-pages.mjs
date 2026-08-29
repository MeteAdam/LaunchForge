import { spawnSync } from "child_process";

process.env.SKIP_ENV_VALIDATION = "1";
process.env.STATIC_EXPORT = "true";
process.env.NODE_ENV = "production";

console.log("🚀 Building static showcase for GitHub Pages (output: export)...");

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: true,
  env: {
    ...process.env,
    SKIP_ENV_VALIDATION: "1",
    STATIC_EXPORT: "true",
    NODE_ENV: "production",
    DATABASE_URL: "postgresql://postgres:postgres@localhost:5432/launchforge_dummy",
  },
});

if (result.status !== 0) {
  console.error("❌ Static export build failed with code:", result.status);
  process.exit(result.status || 1);
} else {
  console.log("✅ Static showcase export completed successfully in /out directory!");
}
