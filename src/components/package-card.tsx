"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  formatDuration,
  formatInr,
  type TravelPackage,
} from "@/data/packages";

import { useEnquiry } from "./enquiry-context";
import { PackageDialog } from "./package-dialog";
import { SeasonStrip } from "./season-strip";

/** The first trip runs full width; the rest pair up beside each other, wide then narrow. */
const layouts = {
  lead: {
    article:
      "md:col-span-2 lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-14",
    photo: "aspect-[4/3] md:aspect-[16/9] lg:col-span-7 lg:aspect-[5/4]",
    body: "lg:col-span-5 lg:mt-0",
    sizes: "(min-width: 1440px) 780px, (min-width: 1024px) 57vw, 100vw",
  },
  wide: {
    article: "lg:col-span-7",
    photo: "aspect-[4/3] md:aspect-[4/5] lg:aspect-auto lg:h-[34rem]",
    body: "",
    sizes: "(min-width: 1440px) 970px, (min-width: 768px) 70vw, 100vw",
  },
  narrow: {
    article: "lg:col-span-5",
    photo: "aspect-[4/5] lg:aspect-auto lg:h-[34rem]",
    body: "",
    sizes: "(min-width: 1440px) 540px, (min-width: 768px) 50vw, 100vw",
  },
};

export function PackageCard({
  trip,
  position,
}: {
  trip: TravelPackage;
  position: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { enquireAbout } = useEnquiry();
  const layout =
    position === 0
      ? layouts.lead
      : position % 2 === 1
        ? layouts.wide
        : layouts.narrow;
  const headingId = `${trip.id}-heading`;

  return (
    <article aria-labelledby={headingId} className={layout.article}>
      <div
        className={`relative -mx-5 overflow-hidden bg-lotus sm:mx-0 ${layout.photo}`}
      >
        <Image
          src={trip.cardPhoto.src}
          alt={trip.cardPhoto.alt}
          fill
          placeholder="blur"
          sizes={layout.sizes}
          className="object-cover"
        />
      </div>
      <div className={`mt-6 ${layout.body}`}>
        <h3
          id={headingId}
          className="font-display text-4xl leading-none text-madder lg:text-5xl"
        >
          {trip.destination}
        </h3>
        <p className="mt-2 text-xl font-medium">{trip.route}</p>
        <p className="mt-3 max-w-[56ch] text-ink-soft">{trip.summary}</p>

        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-10">
          <div>
            <dt className="text-base text-ink-soft">Starting price</dt>
            <dd>
              <span className="text-2xl font-semibold">
                {formatInr(trip.startingPriceInr)}
              </span>{" "}
              per person
            </dd>
          </div>
          <div>
            <dt className="text-base text-ink-soft">Duration</dt>
            <dd className="text-2xl font-semibold">{formatDuration(trip)}</dd>
          </div>
        </dl>

        <ul className="mt-5 list-disc space-y-1 pl-5 marker:text-marigold">
          {trip.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="mt-6">
          <SeasonStrip
            bestMonths={trip.bestMonths}
            label={trip.bestMonthsLabel}
          />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
          <button
            type="button"
            className="btn"
            aria-describedby={headingId}
            onClick={() => enquireAbout(trip.id)}
          >
            Enquire about this trip
          </button>
          <button
            type="button"
            className="btn-quiet"
            aria-haspopup="dialog"
            aria-describedby={headingId}
            onClick={() => dialogRef.current?.showModal()}
          >
            See day-by-day plan
          </button>
        </div>
      </div>
      <PackageDialog
        trip={trip}
        dialogRef={dialogRef}
        onEnquire={() => {
          dialogRef.current?.close();
          enquireAbout(trip.id);
        }}
      />
    </article>
  );
}
