import { Reveal } from "@/animations/Reveal";
import { CountUp } from "@/animations/CountUp";

export function Capacity() {
  return (
    <section id="capacidade" className="mx-auto max-w-7xl px-5 py-24 md:py-32">
      <Reveal><h2 className="font-display text-4xl font-bold leading-none md:text-6xl">CAPACIDADE PARA GRANDES DESAFIOS.</h2></Reveal>
      <div className="mt-14 grid border-y border-amber/60 md:grid-cols-2 md:divide-x md:divide-white/10">
        <div className="py-10 md:pr-10">
          <p className="text-steel">Diâmetros de perfuração</p>
          <p className="mt-3 font-display text-6xl font-bold text-amber md:text-8xl"><CountUp to={0.25} decimals={2} /> <span className="text-3xl text-white">a</span> <CountUp to={1.5} decimals={2} /><span className="text-3xl text-white"> m</span></p>
          <p className="mt-2 text-sm text-steel">Alguns equipamentos chegam a 1,60 m.</p>
        </div>
        <div className="border-t border-white/10 py-10 md:border-t-0 md:pl-10">
          <p className="text-steel">Profundidade de perfuração</p>
          <p className="mt-3 font-display text-6xl font-bold text-amber md:text-8xl"><span className="text-3xl text-white">até </span><CountUp to={24} /><span className="text-3xl text-white"> m</span></p>
          <p className="mt-2 text-sm text-steel">Alguns equipamentos chegam a 25 m.</p>
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-sm text-steel">Valores aproximados. A capacidade depende do equipamento utilizado e das condições de cada projeto; diâmetro e profundidade máximos não se combinam em todos os equipamentos. Consulte-nos para avaliar a sua obra.</p>
    </section>
  );
}
