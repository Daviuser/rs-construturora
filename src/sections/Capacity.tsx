import { Reveal } from "@/animations/Reveal";
import { CountUp } from "@/animations/CountUp";

export function Capacity() {
  return (
    <section id="capacidade" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <Reveal><h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.04] text-white">CAPACIDADE PARA GRANDES DESAFIOS.</h2></Reveal>
      <div className="mt-14 grid border-y border-amber/60 md:grid-cols-2 md:divide-x md:divide-white/15">
        <div className="py-10 md:pr-10">
          <p className="text-steel-light">Diâmetros de perfuração</p>
          <p className="mt-3 font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-none tracking-[-.04em] text-amber"><CountUp to={0.25} decimals={2} /> <span className="text-[clamp(1.25rem,2.5vw,1.875rem)] text-white">a</span> <CountUp to={1.5} decimals={2} /><span className="text-[clamp(1.25rem,2.5vw,1.875rem)] text-white"> m</span></p>
          <p className="mt-2 text-sm text-steel-light">Alguns equipamentos chegam a 1,60 m.</p>
        </div>
        <div className="border-t border-white/15 py-10 md:border-t-0 md:pl-10">
          <p className="text-steel-light">Profundidade de perfuração</p>
          <p className="mt-3 font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-none tracking-[-.04em] text-amber"><span className="text-[clamp(1.25rem,2.5vw,1.875rem)] text-white">até </span><CountUp to={24} /><span className="text-[clamp(1.25rem,2.5vw,1.875rem)] text-white"> m</span></p>
          <p className="mt-2 text-sm text-steel-light">Alguns equipamentos chegam a 25 m.</p>
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-sm text-steel-light">Valores aproximados. A capacidade depende do equipamento utilizado e das condições de cada projeto; diâmetro e profundidade máximos não se combinam em todos os equipamentos. Consulte-nos para avaliar a sua obra.</p>
      </div>
    </section>
  );
}
