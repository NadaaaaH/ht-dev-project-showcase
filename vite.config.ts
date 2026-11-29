import { cwd, env as processEnv } from "node:process";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv, type ConfigEnv } from "vite";

const configure = defineConfig({
  vite: {
    server: {
      allowedHosts: [".vercel.run"],
    },
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});

export default (config: ConfigEnv) => {
  const { SHEETS_URL } = loadEnv(config.mode, cwd(), "");
  if (SHEETS_URL) processEnv["SHEETS_URL"] = SHEETS_URL;

  return configure(config);
};
