import { Reveal } from "@/animations/Reveal";
import { services, waLink } from "@/lib/config";
import { CircleDot, Drill, Layers3, ScanSearch, Truck } from "lucide-react";

const serviceIcons = [Drill, Layers3, CircleDot, ScanSearch, Truck];

export function Services() {
  return (
    <section id="servicos" className="bg-[#F1F2F3] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-ink">Soluções de fundação</p>
          <h2 className="max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.04]">SOLUÇÕES PARA CADA TIPO DE FUNDAÇÃO.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <Reveal key={s.title} delay={i * 60}>
                <article className="service-card h-full min-h-[17rem] rounded-sm border border-white/10 bg-ink p-7 text-white shadow-lg shadow-ink/10 md:p-8">
                  <div className="mb-7 grid h-12 w-12 place-items-center border border-amber/70 bg-amber/10 text-amber">
                    <Icon aria-hidden size={24} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-[clamp(1.25rem,2vw,1.5rem)] font-bold text-white">{s.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-steel-light">{s.text}</p>
                  <a href={waLink(`Olá! Gostaria de solicitar um orçamento para: ${s.title}.`)} className="mt-5 inline-flex items-center gap-2 border-b border-amber pb-1 text-sm font-semibold text-amber transition-colors hover:text-white">Solicitar orçamento <span aria-hidden>→</span></a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
