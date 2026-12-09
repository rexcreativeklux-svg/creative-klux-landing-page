"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

// A nav item that opens a panel of links on hover or click (Use cases,
// Industries). Each item is { id, title, short, icon } and links to its
// own page under `path`. Only one menu is open at a time: opening one tells the
// others to close.
export function NavMenu({ label, items, path, columns = 2, width = 900, footer, cta }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const timer = useRef();

  const show = () => {
    clearTimeout(timer.current);
    window.dispatchEvent(new CustomEvent("navmenu:open", { detail: label }));
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    const onOther = (e) => e.detail !== label && setOpen(false);
    window.addEventListener("navmenu:open", onOther);
    return () => {
      window.removeEventListener("navmenu:open", onOther);
      clearTimeout(timer.current);
    };
  }, [label]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const panelId = `menu-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div ref={wrap} onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : show())}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex cursor-pointer items-center gap-1 hover:text-[#1447e6] ${open ? "text-[#1447e6]" : "text-[#0b1220]"}`}
      >
        {label}
        <ChevronDown size={16} strokeWidth={2.2} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Centred under the whole nav bar (the nav is the positioned parent),
          not under the button. The top padding bridges the gap so the pointer
          can travel down into the panel without closing it. */}
      <div
        id={panelId}
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-[opacity,translate] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
        style={{ width: `min(${width}px, calc(100vw - 24px))` }}
      >
        <div className="rounded-[28px] border border-white/80 bg-white p-3 shadow-[0_24px_60px_rgba(20,40,90,.18)]">
          <ul className="grid gap-1" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {items.map(({ id, title, short, icon: Icon }) => (
              <li key={id}>
                <Link
                  href={`${path}/${id}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-3.5 rounded-2xl p-3 hover:bg-[#faf4ef]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f7f3ee] text-[#0b1220] transition-colors group-hover:bg-[#1447e6] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[15px] font-semibold text-[#0b1220]">{title}</span>
                    <span className="mt-0.5 block truncate text-[13.5px] font-normal text-[#576470]">{short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl bg-[linear-gradient(90deg,#e3ebff,#f3e4ff)] px-5 py-4">
            <span className="text-[14px] font-medium text-[#0b1220]">{footer}</span>
            <Link
              href={path}
              onClick={() => setOpen(false)}
              className="group inline-flex items-center gap-1.5 text-[14px] font-semibold whitespace-nowrap text-[#1447e6]"
            >
              {cta}
              <ArrowRight size={15} strokeWidth={2.4} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
