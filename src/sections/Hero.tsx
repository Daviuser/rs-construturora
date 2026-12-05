"use client";
import { useTypewriter } from "@/hooks/useTypewriter";
import { waLink } from "@/lib/config";

const words = ["PERFURAÇÃO DE SOLO", "FUNDAÇÕES PROFUNDAS", "ENGENHARIA DE PRECISÃO", "SOLUÇÕES ESTRUTURAIS"];

export function Hero() {
  const word = useTypewriter(words);
  return (
    <section id="inicio" className="relative flex min-h-[88svh] items-center overflow-hidden bg-graphite pb-16 pt-28 text-white">
      <div aria-hidden className="technical-grid absolute inset-y-0 right-0 hidden w-[44%] opacity-70 lg:block" />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-1/2 hidden aspect-square w-[min(47vw,42rem)] -translate-y-1/2 rounded-full border border-amber/50 lg:block">
        <div className="absolute inset-[9%] rounded-full border border-white/10" />
        <div className="absolute inset-[19%] rounded-full border border-white/10" />
        <div className="absolute inset-[29%] rounded-full border-2 border-amber/70" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-white/10" />
        <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber ring-8 ring-amber/15" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5">
        <div className="line-grow mb-8 h-1 w-24 bg-amber" />
        <h1 className="max-w-5xl font-display text-[clamp(2.25rem,7.2vw,6.5rem)] font-bold leading-[.98] tracking-[-.04em] text-white">
          <span className="mask"><span style={{ "--d": ".1s" } as React.CSSProperties}>ENGENHARIA QUE PERFURA.</span></span>
          <span className="mask"><span className="text-amber" style={{ "--d": ".3s" } as React.CSSProperties}>ESTRUTURAS QUE PERDURAM.</span></span>
        </h1>
        <p className="mt-8 max-w-xl text-[clamp(1rem,1.5vw,1.125rem)] leading-relaxed text-steel-light">
          Especialistas em <strong className="cursor font-display font-semibold text-amber">{word}</strong>
          <span className="mt-2 block text-base">Precisão, segurança e eficiência para obras de todos os portes.</span>
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={waLink()} className="cut bg-amber px-8 py-4 text-center text-sm font-semibold tracking-wide text-ink transition-transform hover:-translate-y-0.5">SOLICITAR ORÇAMENTO</a>
          <a href="#servicos" className="border border-white/30 px-8 py-4 text-center text-sm font-semibold tracking-wide transition-colors hover:border-amber hover:text-amber">CONHECER SERVIÇOS</a>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-sm text-steel-light">
          <li>Atendimento 24 horas</li><li>Uberlândia – MG</li><li>Atuação em todo o Brasil</li>
        </ul>
      </div>
    </section>
  );
}
