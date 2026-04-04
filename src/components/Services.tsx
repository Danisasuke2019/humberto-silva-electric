import { Zap, Shield, Network, Cable } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Instalações Electromecânicas",
    description:
      "Projecto, instalação e manutenção de sistemas electromecânicos para indústria e edifícios.",
  },
  {
    icon: Shield,
    title: "Instalações de Segurança",
    description:
      "Sistemas de CCTV, intrusão, controlo de acessos e detecção de incêndio.",
  },
  {
    icon: Network,
    title: "Rede de Dados",
    description:
      "Instalação de redes estruturadas em cobre e fibra óptica, certificação e manutenção.",
  },
  {
    icon: Cable,
    title: "Instalações Eléctricas BT e MT",
    description:
      "Quadros eléctricos, postos de transformação, iluminação e infraestruturas de baixa e média tensão.",
  },
];

const Services = () => (
  <section id="servicos" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
          O que fazemos
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Os Nossos Serviços
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="group bg-card rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow border"
          >
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <s.icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {s.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
