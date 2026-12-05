import { Building2, Construction, Fence, Factory, House, RadioTower, Warehouse } from "lucide-react";
import { Reveal } from "@/animations/Reveal";

const applications = [
  { label: "Silos", Icon: Warehouse },
  { label: "Galpões", Icon: Factory },
  { label: "Edifícios", Icon: Building2 },
  { label: "Torres", Icon: RadioTower },
  { label: "Residências", Icon: House },
  { label: "Cercamentos", Icon: Fence },
  { label: "Obras estruturais", Icon: Construction },
];

const differentiators = [
  { value: "24h", label: "Atendimento" },
  { value: "Revisados", label: "Equipamentos com manutenção regular" },
  { value: "Brasil", label: "Atuação em diferentes regiões" },
];

export function Applications() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-ink">Onde atuamos</p>
          <h2 className="max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.04]">SOLUÇÕES PARA DIFERENTES OBRAS.</h2>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-stretch">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {applications.map(({ label, Icon }, index) => (
              <Reveal key={label} delay={index * 45}>
                <div className="flex h-full min-h-32 flex-col justify-between border border-ink/10 bg-white p-5">
                  <Icon aria-hidden className="text-gold" size={25} strokeWidth={1.6} />
                  <span className="mt-6 font-display text-base font-semibold">{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} className="flex">
            <aside className="technical-grid-light flex w-full flex-col justify-between border border-ink/10 bg-white p-7 md:p-9">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">Diferenciais</p>
                <h3 className="mt-3 font-display text-2xl font-bold">Prontos para acompanhar sua obra.</h3>
              </div>
              <ul className="mt-8 divide-y divide-ink/10">
                {differentiators.map((item) => (
                  <li key={item.label} className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="text-sm text-steel">{item.label}</span>
                    <strong className="text-right font-display text-lg font-bold text-ink">{item.value}</strong>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
