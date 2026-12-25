"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";

import { OTHER_DESTINATION, packages } from "@/data/packages";
import {
  enquirySchema,
  HONEYPOT_FIELD,
  todayInIndia,
  toFieldErrors,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryResponse,
} from "@/lib/enquiry-schema";

import { useEnquiry } from "./enquiry-context";

const REQUEST_TIMEOUT_MS = 20_000;

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; email: string }
  | { state: "failed"; message: string };

const subscribeToNothing = () => () => {};

function dayAfter(isoDate: string) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return undefined;
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function Field({
  name,
  label,
  hint,
  error,
  className = "",
  children,
}: {
  name: EnquiryField;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (props: {
    id: string;
    name: EnquiryField;
    className: string;
    required: true;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}) {
  const id = `enquiry-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children({
        id,
        name,
        className: "field",
        required: true,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy || undefined,
      })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-base text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-base font-medium text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm() {
  const { destination, setDestination } = useEnquiry();
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [startDate, setStartDate] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);
  // The page is prerendered, so "today" is only known once it runs in the browser.
  const today = useSyncExternalStore(
    subscribeToNothing,
    todayInIndia,
    () => undefined,
  );

  useEffect(() => {
    if (status.state === "sent") sentRef.current?.focus();
  }, [status.state]);

  function showErrors(next: EnquiryErrors) {
    setErrors(next);
    const first = Array.from(formRef.current?.elements ?? []).find(
      (element) => (element.getAttribute("name") ?? "") in next,
    );
    if (first instanceof HTMLElement) first.focus();
  }

  function clearError(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as EnquiryField;
    if (!errors[name]) return;
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "sending") return;

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = enquirySchema.safeParse(values);
    if (!result.success) {
      setStatus({ state: "idle" });
      showErrors(toFieldErrors(result.error));
      return;
    }

    setErrors({});
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          [HONEYPOT_FIELD]: values[HONEYPOT_FIELD],
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const body = (await response.json()) as EnquiryResponse;
      if (response.ok && body.ok) {
        setStatus({ state: "sent", email: result.data.email });
        setDestination("");
        setStartDate("");
        return;
      }
      setStatus({
        state: "failed",
        message: body.ok ? "Your enquiry wasn't sent. Try again." : body.message,
      });
      if (!body.ok && body.errors) showErrors(body.errors);
    } catch {
      setStatus({
        state: "failed",
        message:
          "We couldn't confirm that your enquiry was sent. Check your connection and try again.",
      });
    }
  }

  if (status.state === "sent") {
    return (
      <div className="rounded-lg bg-white p-6 sm:p-10">
        <h3
          ref={sentRef}
          tabIndex={-1}
          className="font-display text-3xl text-madder outline-none sm:text-4xl"
        >
          Your enquiry has been sent
        </h3>
        <p className="mt-3 max-w-[48ch]">
          We&apos;ll reply to{" "}
          <strong className="font-semibold break-words">{status.email}</strong>.
          If that address is wrong, send the form again with the right one.
        </p>
        <button
          type="button"
          className="btn-quiet mt-5"
          onClick={() => setStatus({ state: "idle" })}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      onChange={clearError}
      aria-busy={sending}
      aria-labelledby="enquire-heading"
      className="relative grid gap-x-6 gap-y-6 rounded-lg bg-white p-5 sm:grid-cols-2 sm:p-10"
    >
      <Field name="name" label="Name" error={errors.name} className="sm:col-span-2">
        {(props) => <input {...props} type="text" autoComplete="name" />}
      </Field>
      <Field name="phone" label="Phone" error={errors.phone}>
        {(props) => <input {...props} type="tel" autoComplete="tel" />}
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        {(props) => <input {...props} type="email" autoComplete="email" />}
      </Field>
      <Field
        name="destination"
        label="Preferred destination"
        error={errors.destination}
        className="sm:col-span-2"
      >
        {(props) => (
          <select
            {...props}
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            <option value="" disabled>
              Choose a destination
            </option>
            {packages.map((trip) => (
              <option key={trip.id} value={trip.id}>
                {trip.destination}
              </option>
            ))}
            <option value={OTHER_DESTINATION.id}>{OTHER_DESTINATION.label}</option>
          </select>
        )}
      </Field>
      <Field name="startDate" label="Start date" error={errors.startDate}>
        {(props) => (
          <input
            {...props}
            type="date"
            min={today}
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        )}
      </Field>
      <Field name="endDate" label="End date" error={errors.endDate}>
        {(props) => (
          <input {...props} type="date" min={dayAfter(startDate) ?? today} />
        )}
      </Field>
      <Field
        name="travelers"
        label="Number of travelers"
        hint="Include children."
        error={errors.travelers}
      >
        {(props) => (
          <input {...props} type="number" inputMode="numeric" min={1} max={50} step={1} />
        )}
      </Field>

      {/* Honeypot: off screen and out of the tab order, so only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <div role="alert">
          {status.state === "failed" && (
            <p className="mb-5 rounded-md border border-alert bg-[#fdf0ef] px-4 py-3 font-medium text-alert">
              {status.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          aria-disabled={sending}
          className="btn w-full text-xl aria-disabled:cursor-progress aria-disabled:bg-lotus-deep sm:w-auto sm:px-10"
        >
          {sending ? "Sending your enquiry…" : "Send enquiry"}
        </button>
        <p className="mt-4 text-base text-ink-soft">
          We use these details only to answer your enquiry.
        </p>
        <p role="status" className="sr-only">
          {sending ? "Sending your enquiry" : ""}
        </p>
      </div>
    </form>
  );
}
