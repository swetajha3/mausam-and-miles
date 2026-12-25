import { navLinks, site } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-white shadow-[0_1px_0_var(--color-lotus-deep)]">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-4 px-5 sm:h-[4.5rem] sm:gap-8 sm:px-8 lg:px-12">
        <a
          href="#main"
          className="mr-auto whitespace-nowrap font-display text-xl text-madder sm:text-[1.625rem]"
        >
          {site.name}
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-4 sm:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex min-h-11 items-center whitespace-nowrap text-base font-medium decoration-marigold decoration-2 underline-offset-8 hover:underline sm:text-lg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Phones get the same button in the hero and the bottom bar. */}
        <a href="#enquire" className="btn hidden! sm:inline-flex!">
          Enquire Now
        </a>
      </div>
    </header>
  );
}
