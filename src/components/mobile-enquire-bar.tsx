"use client";

import { useEffect, useState } from "react";

/** Phone-only bar. It steps aside while the hero button or the form is on screen. */
export function MobileEnquireBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    for (const target of document.querySelectorAll("#hero .btn, #enquire")) {
      observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-20 bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-1px_0_var(--color-lotus-deep)] transition-transform duration-200 sm:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a href="#enquire" className="btn w-full">
        Enquire Now
      </a>
    </div>
  );
}
