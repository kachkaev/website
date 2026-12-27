import type { Metadata } from "next";
import { cacheLife, cacheTag, io } from "next/cache";
import { getImageProps } from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import photo from "../../public/images/alexander_kachkaev.jpg";
import { KeyProfiles } from "./page/key-profiles";
import { cn } from "./shared/cn";
import { ImageReveal } from "./shared/image-reveal";
import { Mailto } from "./shared/mailto";
import { profileInfosCacheTag } from "./shared/profile-infos";

const photoClassName = cn(
  "block size-[100px] overflow-hidden rounded-[5px] bg-gray-300 text-gray-300",
);

/** Preserves the size of the photo while it is loading */
const photoPlaceholder = <div className={photoClassName} />;

async function PageContents() {
  "use cache";
  // Updating a profile info marks the tag as stale, so the next visit still gets the old page
  // while a new one is rendered. The short lifetime covers files that are edited by hand.
  cacheLife("minutes");
  cacheTag(profileInfosCacheTag);

  const locale = await getLocale();
  const t = await getTranslations("index");

  const { props: photoProps } = getImageProps({
    className: photoClassName,
    width: 100,
    height: 100,
    loading: "eager",
    fetchPriority: "high",
    alt: t("photoAlt"),
    src: photo,
  });

  return (
    <>
      {/* Header */}
      <h1>
        {t("h1.firstName")}{" "}
        <span className="relative inline-block">
          {t("h1.lastName")}
          {locale === "en" && (
            <span className="absolute inset-x-0 bottom-[-20px] inline-block text-center text-[13px] font-normal opacity-60">
              {" "}
              <span className="invisible">(</span>
              catch · ka ′ yev
              <span className="invisible">)</span>
            </span>
          )}
        </span>
      </h1>

      {/* Description */}
      <p className="description-on-index-page">
        <span>{t("intro.l1")}</span>{" "}
        <span>
          {t.rich("intro.l2", {
            gicentre: (chunks) => (
              <a
                href="https://www.gicentre.net/about"
                className="whitespace-nowrap"
              >
                {chunks}
              </a>
            ),
          })}
        </span>{" "}
        <span>{t("intro.l3")}</span>
      </p>

      {/* Photo */}
      <div className="float-right mt-1 mb-8 ml-8">
        <ImageReveal fallback={photoPlaceholder}>
          <img {...photoProps} />
        </ImageReveal>
      </div>

      {/* Key profiles */}
      <KeyProfiles />

      {/* Misc profiles */}
      <div className="clear-both" />
      <div className="mt-6 text-center">
        <a className="mx-1" href="https://gitlab.com/kachkaev">
          {t("profiles.gitlab.name")}
        </a>{" "}
        <a className="mx-1" href="https://t.me/kachkaev">
          {t("profiles.telegram.name")}
        </a>{" "}
        <a className="mx-1" href="https://www.facebook.com/kachkaev">
          {t("profiles.facebook.name")}
        </a>{" "}
        {locale === "ru" && (
          <>
            {" "}
            <a className="mx-1" href="https://habr.com/users/kachkaev/">
              {t("profiles.habr.name")}
            </a>
            &nbsp;
            <a
              className="mx-1"
              href="https://ru.wikipedia.org/wiki/Участник:Kachkaev"
            >
              {t("profiles.wikipedia.name")}
            </a>
          </>
        )}{" "}
      </div>

      {/* Email */}
      <div className="mt-5 text-center">
        <Mailto />
        <div className="opacity-60">{t("emailRemark")}</div>
      </div>
    </>
  );
}

export default async function Page() {
  // Keeps the cached contents out of `next build`, where DATA_DIR is empty.
  // An io() call inside the cache scope does not do that, as it resolves immediately there.
  await io();

  return <PageContents />;
}

/**
 * Allows the route to block until its contents are ready, instead of streaming profile
 * descriptions into placeholders. The height of a description depends on how its text wraps,
 * so a placeholder cannot reserve the right space for it.
 */
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("index");

  return {
    title: t("title"),
    description: t("description"),
  };
}
