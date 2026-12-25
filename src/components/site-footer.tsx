import { navLinks, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-madder-deep text-white">
      {/* Extra space at the bottom on phones keeps the note above the enquire bar. */}
      <div className="mx-auto max-w-[90rem] px-5 pt-12 pb-28 sm:px-8 sm:pb-12 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-3xl">{site.name}</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8">
              {[...navLinks, { href: "#enquire", label: "Enquire" }].map(
                (link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex min-h-11 items-center decoration-marigold decoration-2 underline-offset-8 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-base text-lotus">
          Demo site with sample packages.
        </p>
      </div>
    </footer>
  );
}
