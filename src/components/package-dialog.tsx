import Image from "next/image";
import type { RefObject } from "react";

import { formatInr, type TravelPackage } from "@/data/packages";

function DetailList({
  title,
  items,
  marker,
}: {
  title: string;
  items: string[];
  marker: "included" | "excluded";
}) {
  return (
    <div>
      <h3 className="font-display text-2xl text-madder">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="mt-1 size-5 shrink-0 fill-none stroke-madder stroke-2"
            >
              <path
                d={marker === "included" ? "M4 10.5l4 4 8-9" : "M5 5l10 10M15 5L5 15"}
              />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Native modal dialog: the browser handles focus trapping, Escape and returning focus. */
export function PackageDialog({
  trip,
  dialogRef,
  onEnquire,
}: {
  trip: TravelPackage;
  dialogRef: RefObject<HTMLDialogElement | null>;
  onEnquire: () => void;
}) {
  const titleId = `${trip.id}-dialog-title`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // Clicks on the backdrop land on the dialog element itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-ink backdrop:bg-ink/70 md:m-auto md:h-[min(56rem,90dvh)] md:w-[min(64rem,92vw)] md:rounded-lg"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-3 md:px-8">
          <h2
            id={titleId}
            className="font-display text-2xl leading-tight text-madder md:text-3xl"
          >
            {trip.destination}, day by day
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn-quiet -mr-1 shrink-0 px-1"
          >
            Close
          </button>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={`${trip.destination} trip details`}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain focus-visible:-outline-offset-3"
        >
          <div className="relative aspect-[16/9] bg-lotus md:aspect-[3/1]">
            <Image
              src={trip.detailPhoto.src}
              alt={trip.detailPhoto.alt}
              fill
              sizes="(min-width: 1120px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="grid gap-12 px-5 py-8 md:grid-cols-[3fr_2fr] md:px-8 md:py-10">
            <div>
              <h3 className="font-display text-2xl text-madder">Itinerary</h3>
              <ol className="mt-4 space-y-6">
                {trip.itinerary.map((day, index) => (
                  <li key={day.title} className="grid grid-cols-[4rem_1fr]">
                    <p className="font-semibold text-madder">Day {index + 1}</p>
                    <div>
                      <h4 className="font-semibold">{day.title}</h4>
                      <p className="mt-0.5 text-ink-soft">{day.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-9">
              <DetailList title="Included" items={trip.inclusions} marker="included" />
              <DetailList title="Not included" items={trip.exclusions} marker="excluded" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 bg-lotus px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>
            <span className="font-semibold">
              From {formatInr(trip.startingPriceInr)}
            </span>{" "}
            per person on twin sharing
          </p>
          <button type="button" className="btn shrink-0" onClick={onEnquire}>
            Enquire about this trip
          </button>
        </div>
      </div>
    </dialog>
  );
}
