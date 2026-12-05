"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, waLink } from "@/lib/config";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 text-white transition-colors duration-300 ${solid || open ? "bg-graphite/95 shadow-sm backdrop-blur-sm" : "bg-graphite/90 backdrop-blur-sm"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20">
        <a href="#inicio" className="flex items-center gap-3" aria-label="RSILVA Construtora – início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" width={64} height={44} className="h-10 w-auto md:h-12" />
          <span className="font-display text-sm font-bold tracking-[.18em]">RSILVA CONSTRUTORA</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-steel-light transition-colors hover:text-amber">{n.label}</a>
          ))}
          <a href={waLink()} className="cut bg-amber px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5">Orçamento</a>
        </nav>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col px-5 pb-6 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-lg font-medium">{n.label}</a>
          ))}
          <a href={waLink()} className="cut mt-5 bg-amber py-4 text-center font-semibold text-ink">Solicitar orçamento</a>
        </nav>
      )}
    </header>
  );
}
