import { EnquiryProvider } from "@/components/enquiry-context";
import { EnquirySection } from "@/components/enquiry-section";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { MobileEnquireBar } from "@/components/mobile-enquire-bar";
import { PackageCard } from "@/components/package-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { packages } from "@/data/packages";

export default function Home() {
  return (
    <EnquiryProvider>
      <a
        href="#main"
        className="btn sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:px-6 focus:py-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <section
          id="trips"
          aria-labelledby="trips-heading"
          className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="max-w-2xl">
            <h2
              id="trips-heading"
              className="font-display text-4xl leading-tight text-madder sm:text-5xl"
            >
              Three trips, each in its best months
            </h2>
            <p className="mt-4 text-xl text-ink-soft">
              Use these as they are or as a starting point. Dates, stops and
              hotels can all change.
            </p>
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-24">
            {packages.map((trip, index) => (
              <PackageCard key={trip.id} trip={trip} position={index} />
            ))}
          </div>
        </section>
        <HowItWorks />
        <EnquirySection />
      </main>
      <SiteFooter />
      <MobileEnquireBar />
    </EnquiryProvider>
  );
}
