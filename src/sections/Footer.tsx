import { company, nav, services } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-amber/60 bg-graphite text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="RSILVA Construtora" width={120} height={80} loading="lazy" className="h-16 w-auto" />
          <p className="mt-4 text-sm text-steel-light">Perfuração de solo e fundações profundas em Uberlândia – MG, com atendimento em todo o Brasil.</p>
        </div>
        <nav aria-label="Rodapé"><h3 className="mb-3 font-display font-bold text-white">Navegação</h3>{nav.map((n) => <a key={n.href} href={n.href} className="block py-1 text-sm text-steel-light hover:text-amber">{n.label}</a>)}</nav>
        <div><h3 className="mb-3 font-display font-bold text-white">Serviços</h3>{services.map((s) => <p key={s.title} className="py-1 text-sm text-steel-light">{s.title}</p>)}</div>
        <div className="text-sm text-steel-light"><h3 className="mb-3 font-display font-bold text-white">Contato</h3><p>{company.phone}</p><p>{company.phone2}</p><p className="mt-2">{company.address}</p></div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-steel-light">
        © {new Date().getFullYear()} RSILVA Construtora · CNPJ {company.cnpj}
      </div>
    </footer>
  );
}
