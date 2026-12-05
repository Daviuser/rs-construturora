export const company = {
  name: "RSILVA Construtora",
  cnpj: "44.611.591/0001-09",
  phone: "(34) 99240-0803",
  phone2: "(34) 99194-3933",
  whatsapp: "5534992400803",
  address: "Rua Padre Landell de Moura, 330 – Jardim Europa, Uberlândia – MG, CEP 38414-687",
  instagram: "https://instagram.com/rsilva.construtora",
  facebook: "https://facebook.com/search/top?q=Rsilva%20Construtora", // TODO: trocar pela URL real da página
  site: "https://www.rsilvaconstrutora.com.br", // TODO: domínio definitivo
};

export const waMessage =
  "Olá! Conheci a RSILVA Construtora pelo site e gostaria de solicitar um orçamento para um serviço de perfuração.";
export const waLink = (msg = waMessage) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;

export const mapsEmbed =
  "https://www.google.com/maps?q=" + encodeURIComponent(company.address) + "&output=embed";
export const mapsLink =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(company.address);

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Empresa", href: "#empresa" },
  { label: "Serviços", href: "#servicos" },
  { label: "Capacidade técnica", href: "#capacidade" },
  { label: "Contato", href: "#contato" },
];

// Imagens: substituir por fotos reais em /public/images/services/
export const services = [
  { title: "Perfuração de Brocas", img: "/images/services/brocas.jpg", text: "Perfuração especializada para execução de brocas utilizadas em fundações e estruturas de diferentes portes." },
  { title: "Estacas Escavadas", img: "/images/services/estacas.jpg", text: "Execução de estacas escavadas para fundações profundas, atendendo às necessidades de diferentes projetos estruturais." },
  { title: "Tubulões", img: "/images/services/tubuloes.jpg", text: "Execução de tubulões para soluções de fundação, conforme as especificações técnicas de cada obra." },
  { title: "Perfuração de Bases e Sondagens", img: "/images/services/sondagens.jpg", text: "Serviços especializados de perfuração para bases e sondagens, contribuindo para a preparação e execução de projetos." },
  { title: "Locação de Equipamentos", img: "/images/services/locacao.jpg", text: "Perfuratriz de solo, perfuratriz escavada, mini escavadeira e mini carregadeira." },
];
