import { MapPin, Phone, Mail } from "lucide-react";

const Contact = () => (
  <section id="contacto" className="py-20 bg-primary text-primary-foreground">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
          Fale connosco
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">Entre em Contacto</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-foreground/10 mb-4">
            <Phone className="h-6 w-6 text-accent" />
          </div>
          <h3 className="font-semibold mb-1">Telefone</h3>
          <p className="text-primary-foreground/70 text-sm">+351 000 000 000</p>
        </div>
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-foreground/10 mb-4">
            <Mail className="h-6 w-6 text-accent" />
          </div>
          <h3 className="font-semibold mb-1">Email</h3>
          <p className="text-primary-foreground/70 text-sm">geral@hse.pt</p>
        </div>
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-foreground/10 mb-4">
            <MapPin className="h-6 w-6 text-accent" />
          </div>
          <h3 className="font-semibold mb-1">Localização</h3>
          <p className="text-primary-foreground/70 text-sm">Portugal</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <a
          href="mailto:geral@hse.pt"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-colors"
        >
          Enviar Email
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
