import { z } from "zod";

import { extractDataFromWebPage } from "./extract-data-from-web-page";
import { parseCount } from "./parse-count";
import type { ProfileDefinition } from "./types";

const infoSchema = z.object({ tweetCount: z.number() });

export function generateTwitterProfileDefinition(
  twitterAccountId: string,
): ProfileDefinition<typeof infoSchema> {
  return {
    infoSchema,
    generateInfo: ({ errorPathPrefix }) =>
      extractDataFromWebPage({
        errorPathPrefix,
        handler: async ({ page }) => {
          await page.goto(`https://twitter.com/${twitterAccountId}`, {
            waitUntil: "domcontentloaded",
          });
          const tweetCountText = await page.locator("h2+div").textContent();

          return { tweetCount: parseCount(tweetCountText) };
        },
      }),
  };
}
