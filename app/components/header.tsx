"use client";

import { useEffect, useState } from "react";

const sections = ["about", "projects", "contact"];

export default function Header() {
  const [active, setActive] = useState("");
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const title = document.getElementById("hero-name");
    const targets = sections.map((id) => document.getElementById(id));

    function update() {
      setShowName(!!title && title.getBoundingClientRect().bottom < 80);
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = targets
        .filter(
          (target) =>
            target &&
            target.getBoundingClientRect().top <= window.innerHeight * 0.35,
        )
        .pop();
      setActive(atEnd ? "contact" : (current?.id ?? ""));
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="glass">
      <a
        className="brand"
        data-expanded={showName}
        href="#top"
        aria-label="Back to top"
      >
        A
        <span>
          <span>aron&nbsp;</span>
        </span>
        S
        <span>
          <span>eymour</span>
        </span>
        <b>.</b>
      </a>
      <nav aria-label="Main">
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
          >
            {id}
          </a>
        ))}
      </nav>
    </header>
  );
}
