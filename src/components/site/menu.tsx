"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type MenuItem = { href: string; label: string; current: boolean };

/** Menú del celular. En pantallas anchas los enlaces van en la cabecera. */
export function Menu({
  items,
  openLabel,
  closeLabel,
  navLabel,
}: {
  items: MenuItem[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <div className="menu">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="menu-celular"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? closeLabel : openLabel}
      </button>
      <nav id="menu-celular" aria-label={navLabel} hidden={!open}>
        {items.map((item, index) => (
          <Link
            href={item.href}
            key={item.href}
            style={{ "--orden": index } as React.CSSProperties}
            aria-current={item.current ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
