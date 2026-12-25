import { destinationLabel } from "@/data/packages";
import type { Enquiry } from "@/lib/enquiry-schema";

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);

const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );

export function buildEnquiryEmail(enquiry: Enquiry) {
  const rows: [label: string, value: string][] = [
    ["Name", enquiry.name],
    ["Phone", enquiry.phone],
    ["Email", enquiry.email],
    ["Preferred destination", destinationLabel(enquiry.destination)],
    ["Start date", formatDate(enquiry.startDate)],
    ["End date", formatDate(enquiry.endDate)],
    ["Number of travelers", String(enquiry.travelers)],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:10px 16px 10px 0;border-bottom:1px solid #ead5d2;color:#6b1b2a;font-weight:600">${escapeHtml(label)}</th><td style="padding:10px 0;border-bottom:1px solid #ead5d2">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return {
    subject: `Trip enquiry from ${enquiry.name}`,
    html: `<!doctype html><html lang="en"><body style="margin:0;padding:24px;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#2b1217"><h1 style="font-size:22px;margin:0 0 16px">New trip enquiry</h1><table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse;max-width:600px;width:100%">${htmlRows}</table><p style="margin:20px 0 0">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p></body></html>`,
    text: [
      "New trip enquiry",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      `Reply to this email to answer ${enquiry.name} directly.`,
    ].join("\n"),
  };
}
