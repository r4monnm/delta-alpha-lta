"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/content";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Header({ nav }: { nav: NavItem[] }) {
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenu(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu && !mobile) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (menu) ref.current?.querySelector<HTMLElement>(`[data-menu="${menu}"]`)?.focus();
      else toggleRef.current?.focus();
      setMenu(null);
      if (!menu) setMobile(false);
    }
    function onPointer(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) setMenu(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menu, mobile]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  return (
    <header
      ref={ref}
      className="sticky top-0 z-50 border-b border-pearl/60 bg-paper"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null);
      }}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <Link href="/" className="shrink-0 py-2">
          <Image
            src="/brand/lta-wordmark-burgundy.png"
            alt="Lambda Theta Alpha Latin Sorority, Incorporated. Delta Alpha Chapter home"
            width={2338}
            height={358}
            sizes="480px"
            quality={85}
            priority
            className="h-auto w-[200px] md:w-[240px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const open = menu === item.label;
              const wide = (item.children?.length ?? 0) > 8;
              const base =
                "flex items-center gap-1.5 rounded-full px-4 py-2 font-medium text-burgundy transition-colors hover:bg-burgundy/8";
              return (
                <li key={item.label} className={wide ? "" : "relative"}>
                  {item.children ? (
                    <button
                      type="button"
                      data-menu={item.label}
                      aria-expanded={open}
                      aria-controls={`menu-${item.label}`}
                      onClick={() => setMenu(open ? null : item.label)}
                      className={`${base} ${open ? "bg-burgundy/8" : ""}`}
                    >
                      {item.label}
                      <Chevron open={open} />
                    </button>
                  ) : (
                    <Link href={item.href!} className={base} aria-current={pathname === item.href ? "page" : undefined}>
                      {item.label}
                    </Link>
                  )}
                  {item.children && (
                    <div
                      id={`menu-${item.label}`}
                      hidden={!open}
                      className={
                        wide
                          ? "absolute inset-x-0 top-full border-b border-pearl bg-white"
                          : "absolute left-0 top-full mt-3 w-60 rounded-2xl border border-pearl bg-white p-2"
                      }
                    >
                      <div className={wide ? "wrap py-8" : ""}>
                        {wide && item.overview && (
                          <Link href={item.overview} className="mb-4 inline-block font-display text-2xl text-burgundy underline-offset-4 hover:underline">
                            See every line on the timeline
                          </Link>
                        )}
                        <ul className={wide ? "columns-3 gap-8 xl:columns-4" : ""}>
                          {item.children.map((child) => (
                            <li key={child.href} className="break-inside-avoid">
                              <Link href={child.href} className="block rounded-xl px-3 py-2 leading-snug text-burgundy hover:bg-paper">
                                {child.label}
                                {child.detail && <span className="block text-sm text-charcoal">{child.detail}</span>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={mobile}
          aria-controls="mobile-nav"
          onClick={() => setMobile(!mobile)}
          className="-mr-2 grid size-11 place-items-center rounded-full text-burgundy lg:hidden"
        >
          <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
            {mobile ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!mobile}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-paper md:h-[calc(100dvh-5rem)] lg:hidden"
      >
        <ul className="wrap divide-y divide-pearl/70 pb-16 pt-2">
          {nav.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-3xl text-burgundy [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <svg viewBox="0 0 12 12" aria-hidden="true" className="size-4 transition-transform group-open:rotate-180">
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </summary>
                  <ul className="pb-5">
                    {(item.children?.length ?? 0) > 8 && item.overview && (
                      <li>
                        <Link href={item.overview} className="block py-2.5 font-medium text-burgundy underline underline-offset-4">
                          See every line on the timeline
                        </Link>
                      </li>
                    )}
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-2.5 leading-snug text-burgundy">
                          {child.label}
                          {child.detail && <span className="block text-sm text-charcoal">{child.detail}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link href={item.href!} onClick={() => setMobile(false)} className="block py-4 font-display text-3xl text-burgundy">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
