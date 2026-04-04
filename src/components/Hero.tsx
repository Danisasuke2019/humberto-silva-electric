import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight } from "lucide-react";

const Hero = () => (
  <section
    id="inicio"
    className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
  >
    <img
      src={heroBg}
      alt="Infraestrutura elétrica"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

    <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
      <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
        Infraestruturas Eléctricas e Comunicações
      </p>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
        Soluções Eléctricas de Confiança
      </h1>
      <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
        Instalações electromecânicas, segurança, redes de dados e instalações eléctricas
        de baixa e média tensão. Qualidade e experiência ao serviço dos nossos clientes.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="#servicos"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-colors"
        >
          Os Nossos Serviços
          <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href="#contacto"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
        >
          Pedir Orçamento
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
