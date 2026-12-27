import { getLocale, getTranslations } from "next-intl/server";
import type * as React from "react";

import { cn } from "../shared/cn";
import { ImageReveal } from "../shared/image-reveal";
import { type ProfileInfo, readProfileInfo } from "../shared/profile-infos";

function KeyProfile({
  name,
  url,
  description,
}: {
  name: string;
  url: string;
  /** Undefined when the profile info is missing or unreadable */
  description: React.ReactNode;
}) {
  return (
    <>
      <h2>
        <a className="font-semibold whitespace-nowrap" href={url}>
          {name}
        </a>
      </h2>
      <p className="mt-px mb-3 opacity-60">
        {/* A non-breaking space preserves the height of a missing description */}
        {description ?? <>&nbsp;</>}
      </p>
    </>
  );
}

async function Openaccess() {
  const t = await getTranslations("index");
  const profileInfo = await readProfileInfo("openaccess");

  return (
    <KeyProfile
      name={t("profiles.openaccess.name")}
      url="https://openaccess.city.ac.uk/view/creators/Kachkaev=3AA=2E=3A=3A.html"
      description={
        profileInfo &&
        t.rich("profiles.openaccess.description", {
          paperCount: profileInfo.paperCount,
          thesis: (chunks) => (
            <a href="https://openaccess.city.ac.uk/12460/">{chunks}</a>
          ),
        })
      }
    />
  );
}

async function LinkedIn() {
  const t = await getTranslations("index");
  const profileInfo = await readProfileInfo("linkedin");

  return (
    <KeyProfile
      name={t("profiles.linkedin.name")}
      url="https://www.linkedin.com/in/kachkaev/"
      description={
        profileInfo &&
        t("profiles.linkedin.description", {
          connectionCount: profileInfo.connectionCount,
        })
      }
    />
  );
}

async function GitHub() {
  const t = await getTranslations("index");
  const profileInfo = await readProfileInfo("github");

  return (
    <KeyProfile
      name={t("profiles.github.name")}
      url="https://github.com/kachkaev"
      description={
        profileInfo &&
        t.rich("profiles.github.description", {
          repoCount: profileInfo.repoCount,
          website: (chunks) => (
            <a href="https://github.com/kachkaev/website">{chunks}</a>
          ),
        })
      }
    />
  );
}

async function Osm() {
  const t = await getTranslations("index");
  const profileInfo = await readProfileInfo("osm");

  return (
    <KeyProfile
      name={t("profiles.osm.name")}
      url="https://www.openstreetmap.org/user/Kachkaev"
      description={
        profileInfo &&
        t.rich("profiles.osm.description", {
          changesetCount: profileInfo.changesetCount,
          gpsTraceCount: profileInfo.gpsTraceCount,
          hdyc: (chunks) => (
            <a href="https://yosmhm.neis-one.org/?u=Kachkaev&zoom=3&lat=50&lon=20&layers=B00TTF">
              {chunks}
            </a>
          ),
        })
      }
    />
  );
}

async function Twitter() {
  const locale = await getLocale();
  const t = await getTranslations("index");

  const en = {
    url: "https://twitter.com/kachkaev",
    profileInfo: await readProfileInfo("twitter-en"),
  };
  const ru = {
    url: "https://twitter.com/kachkaev_ru",
    profileInfo: await readProfileInfo("twitter-ru"),
  };
  const [main, other] = locale === "en" ? [en, ru] : [ru, en];

  return (
    <KeyProfile
      name={t("profiles.twitter.name")}
      url={main.url}
      description={
        main.profileInfo &&
        other.profileInfo &&
        t.rich("profiles.twitter.description", {
          tweetCount: main.profileInfo.tweetCount,
          otherTweetCount: other.profileInfo.tweetCount,
          other: (chunks) => <a href={other.url}>{chunks}</a>,
        })
      }
    />
  );
}

function shuffle<T>(array: readonly T[]): T[] {
  return array.toSorted(() => Math.random() - 0.5);
}

const photoStripClassName = cn(
  "relative -mt-2 h-[50px] overflow-hidden rounded-[5px] bg-gray-300 bg-clip-padding",
);

/** Preserves the height of the photo strip while its photos are loading */
const photosLoadingPlaceholder = <div className={photoStripClassName} />;

/** Preserves the height of the photo strip when photos are missing, but stays hidden */
const photosMissingPlaceholder = (
  <div className={cn(photoStripClassName, "invisible")} />
);

function FlickrPhotos({
  photos,
}: {
  photos: ProfileInfo<"flickr">["mostViewedPhotos"];
}) {
  if (photos.length === 0) {
    return photosMissingPlaceholder;
  }

  // The order stays the same for as long as the page is cached
  const shuffledPhotos = shuffle(photos);

  return (
    <div className={photoStripClassName}>
      <div className="absolute whitespace-nowrap">
        {shuffledPhotos.map(({ thumbnailUrl, title, url }) => (
          <a
            key={url}
            href={url}
            title={title}
            className="group relative inline-block size-[50px] border-none! grayscale hover:grayscale-0 active:grayscale-0"
          >
            <img
              className="inline-block"
              src={thumbnailUrl}
              alt={title}
              width={50}
              height={50}
            />
            <span className="absolute inset-x-0 bottom-0 block bg-slate-500 group-hover:border-t-2 group-hover:border-t-red-500" />
          </a>
        ))}
      </div>
    </div>
  );
}

async function Flickr() {
  const t = await getTranslations("index");
  const profileInfo = await readProfileInfo("flickr");

  return (
    <>
      <KeyProfile
        name={t("profiles.flickr.name")}
        url="https://www.flickr.com/people/kachkaev"
        description={
          profileInfo &&
          t("profiles.flickr.description", {
            photoCount: profileInfo.photoCount,
          })
        }
      />
      <ImageReveal fallback={photosLoadingPlaceholder}>
        <FlickrPhotos photos={profileInfo?.mostViewedPhotos ?? []} />
      </ImageReveal>
    </>
  );
}

export function KeyProfiles() {
  return (
    <>
      <Openaccess />
      <LinkedIn />
      <GitHub />
      <Osm />
      <Twitter />
      <Flickr />
    </>
  );
}
