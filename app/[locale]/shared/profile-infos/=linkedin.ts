import { z } from "zod";

import { extractDataFromWebPage } from "./shared/extract-data-from-web-page";
import { parseCount } from "./shared/parse-count";
import type { ProfileDefinition } from "./shared/types";

const infoSchema = z.object({ connectionCount: z.number() });

export const linkedinProfileDefinition = {
  infoSchema,
  generateInfo: ({ errorPathPrefix }) =>
    extractDataFromWebPage({
      errorPathPrefix,
      handler: async ({ page }) => {
        await page.goto("https://www.linkedin.com/in/kachkaev/", {
          waitUntil: "domcontentloaded",
        });

        const connectionCountText = await page
          .locator(".top-card__subline-item:last-child")
          .textContent();

        return { connectionCount: parseCount(connectionCountText) };
      },
    }),
} satisfies ProfileDefinition<typeof infoSchema>;
