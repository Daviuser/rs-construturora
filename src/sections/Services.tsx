import { Reveal } from "@/animations/Reveal";
import { services, waLink } from "@/lib/config";

export function Services() {
  return (
    <section id="servicos" className="bg-graphite py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal><h2 className="max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.04]">SOLUÇÕES PARA CADA TIPO DE FUNDAÇÃO.</h2></Reveal>
        <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className={i === 0 ? "lg:col-span-2" : ""}>
              <article className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden bg-ink p-7">
                {/* Fotos ilustrativas: substituir em /public/images/services/ */}
                <div aria-hidden className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `linear-gradient(to top,#080808 30%,rgba(8,8,8,.2)), url(${s.img}), var(--hatch)`, backgroundSize: "cover", backgroundPosition: "center" }} />
                <div className="relative">
                  <h3 className="font-display text-[clamp(1.35rem,2vw,1.5rem)] font-bold">{s.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-steel">{s.text}</p>
                  <a href={waLink(`Olá! Gostaria de solicitar um orçamento para: ${s.title}.`)} className="mt-5 inline-block border-b-2 border-amber pb-1 text-sm font-semibold transition-colors group-hover:text-amber">Solicitar orçamento</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
