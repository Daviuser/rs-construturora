import { Instagram, Facebook, MessageCircle, MapPin } from "lucide-react";
import { company, waLink, mapsEmbed, mapsLink } from "@/lib/config";

const btn = "flex items-center gap-2 border border-white/20 px-4 py-3 text-sm transition-colors hover:border-amber hover:text-amber";

export function Contact() {
  return (
    <>
      <section className="bg-amber py-24 text-ink md:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="max-w-4xl font-display text-4xl font-bold leading-none md:text-7xl">SEU PROJETO COMEÇA COM UMA FUNDAÇÃO FORTE.</h2>
          <p className="mt-6 max-w-xl text-lg">Conte com a capacidade técnica e os equipamentos da RSILVA Construtora para executar seu projeto com precisão e eficiência.</p>
          <a href={waLink()} className="mt-9 inline-block bg-ink px-8 py-4 font-display font-bold text-white transition-transform hover:-translate-y-0.5">SOLICITAR UM ORÇAMENTO</a>
        </div>
      </section>
      <section id="contato" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-5xl">CONTATO</h2>
          <dl className="mt-8 space-y-5">
            <div><dt className="text-sm text-steel">WhatsApp principal</dt><dd className="font-display text-xl">{company.phone}</dd></div>
            <div><dt className="text-sm text-steel">WhatsApp secundário</dt><dd className="font-display text-xl">{company.phone2}</dd></div>
            <div><dt className="text-sm text-steel">Endereço operacional</dt><dd>{company.address}</dd></div>
            <div><dt className="text-sm text-steel">Horário</dt><dd>Atendimento 24 horas, de segunda a domingo</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={btn} href={waLink()}><MessageCircle size={18} />WhatsApp</a>
            <a className={btn} href={company.instagram}><Instagram size={18} />@rsilva.construtora</a>
            <a className={btn} href={company.facebook}><Facebook size={18} />Rsilva Construtora</a>
            <a className={btn} href={mapsLink}><MapPin size={18} />Google Maps</a>
          </div>
        </div>
        <iframe title="Localização da RSILVA Construtora" src={mapsEmbed} loading="lazy" className="h-80 w-full border-0 grayscale lg:h-full" />
      </section>
    </>
  );
}
