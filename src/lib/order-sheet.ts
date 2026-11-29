import { env } from "node:process";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const submitOrderToSheets = createServerFn({ method: "POST" })
  .validator(
    z.object({
      nama: z.string().trim().min(2).max(200),
      kategori: z.string().trim().min(1).max(200),
      tenggat: z.string().trim().min(1).max(200),
      addon: z.string().max(2000),
      deskripsi: z.string().trim().min(10).max(5000),
      portofolio: z.boolean(),
    }),
  )
  .handler(async ({ data }) => {
    const sheetsUrl = env["SHEETS_URL"];
    if (!sheetsUrl) {
      throw new Error("SHEETS_URL is not configured");
    }

    const response = await fetch(sheetsUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets request failed with status ${response.status}`);
    }
  });
