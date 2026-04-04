import { CheckCircle2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const points = [
  "Mais de 20 anos de experiência no sector",
  "Equipa técnica qualificada e certificada",
  "Cumprimento de prazos e orçamentos",
  "Assistência e manutenção pós-obra",
];

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="sobre" className="py-20" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`opacity-0 ${isVisible ? "animate-fade-in-left" : ""}`}>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
              Quem somos
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Humberto Silva – Instalações Eléctricas Lda
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Somos uma empresa especializada em infraestruturas eléctricas e de comunicações,
              com uma vasta experiência na execução de projectos de instalações electromecânicas,
              sistemas de segurança, redes de dados e instalações eléctricas de baixa e média tensão.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              A nossa missão é garantir soluções fiáveis, seguras e eficientes,
              adaptadas às necessidades de cada cliente.
            </p>
            <ul className="space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`relative opacity-0 ${isVisible ? "animate-fade-in-right" : ""}`}>
            <div className="aspect-square rounded-2xl bg-primary/5 border flex items-center justify-center">
              <div className="text-center px-8">
                <span className="text-6xl font-bold text-accent">20+</span>
                <p className="text-foreground font-semibold mt-2">Anos de Experiência</p>
                <p className="text-muted-foreground text-sm mt-1">
                  Qualidade e compromisso em cada projecto
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
