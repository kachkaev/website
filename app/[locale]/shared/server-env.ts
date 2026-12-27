import "server-only";

import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const serverEnv = createEnv({
  emptyStringAsUndefined: true,
  experimental__runtimeEnv: process.env,

  server: {
    BASE_URL_EN: z.url().default("http://localhost:3000"),

    // eslint-disable-next-line unicorn/prefer-https -- Local development URL; `localhost` itself is exempt from the rule but its subdomains are not
    BASE_URL_RU: z.url().default("http://ru.localhost:3000"),

    DATA_DIR: z.string().default("./data"),

    GA_MEASUREMENT_ID: z.string().optional(),

    FLICKR_API_KEY: z.string().optional(),
    FLICKR_USER_ID: z.string().optional(),

    PLAYWRIGHT_HEADLESS: z.stringbool().default(true),
    PLAYWRIGHT_USER_AGENT: z
      .string()
      .default(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 14.5; rv:126.0) Gecko/20100101 Firefox/126.0",
      ),

    UPDATE_PROFILE_PROXY_SERVER_URL: z.url().optional(),
    UPDATE_PROFILE_SECURITY_TOKEN: z.string().optional(),
  },
});
