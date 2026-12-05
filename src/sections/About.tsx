import { Reveal } from "@/animations/Reveal";

const points = ["Equipamentos modernos e revisados", "Acompanhamento direto na obra", "Atendimento em todo o território nacional", "Operação especializada", "Suporte 24 horas", "Pagamento com cartões"];

export function About() {
  return (
    <section id="empresa" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:py-32 lg:grid-cols-2">
      <Reveal>
        <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.04]">PRECISÃO QUE COMEÇA NO SOLO.</h2>
        <div className="mt-8 max-w-prose space-y-4 leading-relaxed text-steel">
          <p>A RSILVA Construtora é especializada em perfuração de solo e fundações profundas para obras civis, estruturas de concreto e agronegócio.</p>
          <p>Trabalhamos com equipamentos constantemente revisados, buscando oferecer precisão, segurança e eficiência em cada operação.</p>
          <p>Nossa atuação combina capacidade técnica, acompanhamento direto na obra e soluções adequadas às necessidades de cada projeto.</p>
        </div>
      </Reveal>
      <Reveal delay={150}>
        <ul className="border-t border-amber">
          {points.map((p) => (
            <li key={p} className="flex items-center justify-between border-b border-white/10 py-5 font-display text-[clamp(1rem,1.6vw,1.25rem)] font-medium leading-snug">
              {p}<span aria-hidden className="h-2 w-2 bg-amber" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
