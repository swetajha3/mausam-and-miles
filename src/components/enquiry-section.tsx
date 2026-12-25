import { ENQUIRY_HEADING_ID, ENQUIRY_SECTION_ID } from "./enquiry-context";
import { EnquiryForm } from "./enquiry-form";

export function EnquirySection() {
  return (
    <section
      id={ENQUIRY_SECTION_ID}
      aria-labelledby={ENQUIRY_HEADING_ID}
      className="bg-lotus"
    >
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-28">
        <div className="lg:col-span-5">
          <h2
            id={ENQUIRY_HEADING_ID}
            tabIndex={-1}
            className="font-display text-4xl leading-tight text-madder outline-none sm:text-5xl lg:text-6xl"
          >
            Where would you like to go?
          </h2>
          <p className="mt-4 max-w-[42ch] text-xl text-ink-soft">
            Share your dates and we&apos;ll come back with a plan and a price.
            Sending an enquiry doesn&apos;t commit you to a booking.
          </p>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
