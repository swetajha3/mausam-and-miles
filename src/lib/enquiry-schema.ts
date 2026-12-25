import { z } from "zod";

import { destinationIds } from "@/data/packages";

/** Shared by the form and the API route, so both apply exactly the same rules. */

/** Today as YYYY-MM-DD in India, so the browser and server agree wherever they run. */
export function todayInIndia(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const noControlCharacters = (value: string) => !/\p{Cc}/u.test(value);

const isPhoneNumber = (value: string) => {
  const digits = value.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15;
};

const startDate = z.iso
  .date("Choose a start date.")
  .refine((date) => date >= todayInIndia(), "Start date can't be in the past.");

const endDate = z.iso
  .date("Choose an end date.")
  .refine((date) => date >= todayInIndia(), "End date can't be in the past.");

const dateFields = z.object({ startDate: z.iso.date(), endDate: z.iso.date() });

export const enquirySchema = z
  .object({
    name: z
      .string("Enter your name.")
      .trim()
      .min(1, "Enter your name.")
      .max(100, "Use 100 characters or fewer.")
      .refine(noControlCharacters, "Enter your name on one line."),
    phone: z
      .string("Enter your phone number.")
      .trim()
      .min(1, "Enter your phone number.")
      .max(30, "Enter a valid phone number.")
      .refine(isPhoneNumber, {
        error: "Enter a valid phone number, such as +91 98765 43210.",
        abort: true,
      }),
    email: z
      .string("Enter your email address.")
      .trim()
      .min(1, { error: "Enter your email address.", abort: true })
      .max(254, "Enter a valid email address.")
      .pipe(z.email("Enter a valid email address, such as name@example.com.")),
    destination: z
      .string("Choose a destination.")
      .refine((id) => destinationIds.includes(id), "Choose a destination."),
    startDate,
    endDate,
    travelers: z.coerce
      .number("Enter the number of travelers.")
      .int("Enter a whole number.")
      .min(1, "At least 1 traveler is needed.")
      .max(50, "Enter 50 or fewer travelers."),
  })
  .refine((data) => data.endDate > data.startDate, {
    path: ["endDate"],
    error: "End date must be after the start date.",
    // Compare the dates even when other fields still have errors.
    when: ({ value }) => dateFields.safeParse(value).success,
  });

export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/** First message for each field. */
export function toFieldErrors(error: z.ZodError): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EnquiryField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

/** Hidden field that people never see. Anything typed here came from a bot. */
export const HONEYPOT_FIELD = "website";

export type EnquiryResponse =
  | { ok: true }
  | { ok: false; message: string; errors?: EnquiryErrors };
