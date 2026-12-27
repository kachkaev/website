import { z } from "zod";

import { extractDataFromWebPage } from "./shared/extract-data-from-web-page";
import { parseCount } from "./shared/parse-count";
import type { ProfileDefinition } from "./shared/types";

const infoSchema = z.object({ paperCount: z.number() });

export const openaccessProfileDefinition = {
  infoSchema,
  generateInfo: ({ errorPathPrefix }) =>
    extractDataFromWebPage({
      errorPathPrefix,
      handler: async ({ page }) => {
        await page.goto(
          "https://openaccess.city.ac.uk/view/creators/Kachkaev=3AA=2E=3A=3A.html",
          { waitUntil: "domcontentloaded" },
        );

        const paperCountText = await page
          .locator(".ep_view_blurb strong")
          .textContent();

        return { paperCount: parseCount(paperCountText) };
      },
    }),
} satisfies ProfileDefinition<typeof infoSchema>;
