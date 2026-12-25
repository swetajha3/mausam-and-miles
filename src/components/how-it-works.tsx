import Image from "next/image";

import ghatsPhoto from "@/assets/ghats-monsoon.jpg";

const steps = [
  {
    title: "Send your dates",
    description:
      "Fill in the short form with where you'd like to go, when, and how many people are coming.",
  },
  {
    title: "Shape the plan",
    description:
      "We reply with a day-by-day plan and a price. Ask for changes until it suits you.",
  },
  {
    title: "Confirm and pack",
    description:
      "Once you say yes, we book the hotels, car and permits and send you one clear itinerary.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="on-dark bg-madder text-white lg:grid lg:grid-cols-2"
    >
      <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[42rem]">
        <Image
          src={ghatsPhoto}
          alt="A walled road curving round a green cliff in the Western Ghats, half hidden by monsoon mist"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-left"
        />
      </div>
      <div className="px-5 py-14 sm:px-8 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-20 xl:px-24">
        <h2
          id="how-heading"
          className="font-display text-4xl leading-tight sm:text-5xl"
        >
          How it works
        </h2>
        <ol className="mt-9 space-y-8">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[3.5rem_1fr]">
              <span
                aria-hidden="true"
                className="font-display text-5xl leading-none text-marigold"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-2xl font-semibold leading-tight">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[46ch] text-lotus">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
