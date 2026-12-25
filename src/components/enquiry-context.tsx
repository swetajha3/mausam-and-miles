"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export const ENQUIRY_SECTION_ID = "enquire";
export const ENQUIRY_HEADING_ID = "enquire-heading";

type EnquiryContextValue = {
  destination: string;
  setDestination: (id: string) => void;
  /** Pre-fills the destination, then takes the visitor to the form. */
  enquireAbout: (id: string) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [destination, setDestination] = useState("");

  const value = useMemo(
    () => ({
      destination,
      setDestination,
      enquireAbout(id: string) {
        setDestination(id);
        document.getElementById(ENQUIRY_SECTION_ID)?.scrollIntoView();
        // Focus the heading so keyboard and screen reader users land here too.
        document
          .getElementById(ENQUIRY_HEADING_ID)
          ?.focus({ preventScroll: true });
      },
    }),
    [destination],
  );

  return <EnquiryContext value={value}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}
