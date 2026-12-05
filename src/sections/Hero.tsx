"use client";
import { useTypewriter } from "@/hooks/useTypewriter";
import { waLink } from "@/lib/config";

const words = ["PERFURAÇÃO DE SOLO", "FUNDAÇÕES PROFUNDAS", "ENGENHARIA DE PRECISÃO", "SOLUÇÕES ESTRUTURAIS"];

export function Hero() {
  const word = useTypewriter(words);
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-32">
      {/* Foto ilustrativa: colocar em /public/images/hero.jpg. Sem ela, aparece o padrão técnico. */}
      <div aria-hidden className="absolute inset-0 scale-105" style={{ backgroundImage: "linear-gradient(90deg,#080808 25%,rgba(8,8,8,.35)), url(/images/hero.jpg), var(--hatch)", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5">
        <div className="line-grow mb-8 h-1 w-24 bg-amber" />
        <h1 className="font-display text-[clamp(2.25rem,7.2vw,6.5rem)] font-bold leading-[.98] tracking-[-.04em]">
          <span className="mask"><span style={{ "--d": ".1s" } as React.CSSProperties}>ENGENHARIA QUE PERFURA.</span></span>
          <span className="mask"><span className="text-amber" style={{ "--d": ".3s" } as React.CSSProperties}>ESTRUTURAS QUE PERDURAM.</span></span>
        </h1>
        <p className="mt-8 max-w-xl text-[clamp(1rem,1.5vw,1.125rem)] leading-relaxed text-steel">
          Especialistas em <strong className="cursor font-display font-semibold text-white">{word}</strong>
          <span className="mt-2 block text-base">Precisão, segurança e eficiência para obras de todos os portes.</span>
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={waLink()} className="cut bg-amber px-8 py-4 text-center text-sm font-semibold tracking-wide text-ink transition-transform hover:-translate-y-0.5">SOLICITAR ORÇAMENTO</a>
          <a href="#servicos" className="border border-white/30 px-8 py-4 text-center text-sm font-semibold tracking-wide transition-colors hover:border-amber hover:text-amber">CONHECER SERVIÇOS</a>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-sm text-steel">
          <li>Atendimento 24 horas</li><li>Uberlândia – MG</li><li>Atuação em todo o Brasil</li>
        </ul>
      </div>
    </section>
  );
}
