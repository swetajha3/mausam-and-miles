import Image from "next/image";

import heroPhoto from "@/assets/udaipur-hero.jpg";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="on-dark relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ink sm:min-h-[calc(100svh-4.5rem)]"
    >
      <Image
        src={heroPhoto}
        alt="Udaipur's City Palace glowing in late sun above Lake Pichola, with a red boat crossing the water"
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
        className="-z-20 object-cover object-[62%_100%]"
      />
      {/* Text sits on the sky in portrait and on the water in wide windows. Each gets its own shade. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#1c1a2e]/85 via-[#1c1a2e]/45 via-45% to-transparent to-75% lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-linear-to-t from-[#1f0d10]/90 via-[#1f0d10]/65 via-35% to-transparent to-65% lg:block" />
      <div className="mx-auto w-full max-w-[90rem] px-5 pt-12 pb-12 text-white sm:px-8 sm:pt-16 lg:mt-auto lg:px-12 lg:pb-14">
        <h1
          id="hero-heading"
          className="max-w-[13ch] font-display text-[clamp(3rem,8.2vw,5.5rem)] xl:text-[6.25rem] leading-[0.98] tracking-[-0.01em]"
        >
          See India in its best season
        </h1>
        <p className="mt-5 max-w-[34ch] text-xl leading-snug sm:text-2xl lg:max-w-none">
          Private trips planned around your dates and the months each place is
          at its best.
        </p>
        <a href="#enquire" className="btn mt-7 px-8! text-xl">
          Enquire Now
        </a>
      </div>
    </section>
  );
}
