import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const projects = [
  { image: project1, title: "Quadros Eléctricos Industriais", category: "Instalações Eléctricas" },
  { image: project2, title: "Rede de Fibra Óptica", category: "Redes de Dados" },
  { image: project3, title: "Sistema CCTV Comercial", category: "Segurança" },
  { image: project4, title: "Posto de Transformação MT", category: "Média Tensão" },
  { image: project5, title: "Iluminação LED Escritórios", category: "Instalações Eléctricas" },
  { image: project6, title: "Instalação Electromecânica", category: "Electromecânica" },
];

const Portfolio = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projectos" className="py-20" ref={ref}>
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-14 opacity-0 ${isVisible ? "animate-fade-in" : ""}`}
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
            Portfólio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Projectos Realizados
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`group relative overflow-hidden rounded-xl border shadow-sm opacity-0 ${
                isVisible ? "animate-fade-in" : ""
              }`}
              style={{ animationDelay: isVisible ? `${i * 100}ms` : undefined }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div>
                  <span className="text-accent text-xs font-semibold uppercase tracking-wider">
                    {p.category}
                  </span>
                  <h3 className="text-primary-foreground font-semibold text-lg mt-1">
                    {p.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
