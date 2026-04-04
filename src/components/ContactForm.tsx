import { useState } from "react";
import { Send } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  phone: z.string().trim().min(1, "Telefone é obrigatório").max(20),
  message: z.string().trim().min(1, "Mensagem é obrigatória").max(2000),
});

type ContactForm = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [sending, setSending] = useState(false);

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof ContactForm;
        fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Mensagem enviada com sucesso! Entraremos em contacto brevemente.");
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 1000);
  };

  const inputClass = (field: keyof ContactForm) =>
    `w-full rounded-lg border px-4 py-3 text-sm bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-colors ${
      errors[field] ? "border-destructive" : "border-border"
    }`;

  return (
    <section id="contacto" className="py-20 bg-primary text-primary-foreground" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-14 opacity-0 ${isVisible ? "animate-fade-in" : ""}`}>
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
            Fale connosco
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">Entre em Contacto</h2>
        </div>

        <div className={`grid md:grid-cols-2 gap-12 max-w-5xl mx-auto opacity-0 ${isVisible ? "animate-fade-in" : ""}`} style={{ animationDelay: "200ms" }}>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Informações de Contacto</h3>
              <div className="space-y-4 text-primary-foreground/80 text-sm">
                <p>📞 +351 000 000 000</p>
                <p>✉️ geral@hse.pt</p>
                <p>📍 Portugal</p>
              </div>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Preencha o formulário e entraremos em contacto consigo o mais breve possível.
              Estamos disponíveis para esclarecer qualquer dúvida sobre os nossos serviços.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Nome *"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className={inputClass("name")}
              />
              {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={inputClass("email")}
              />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <input
                type="tel"
                placeholder="Telefone *"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={inputClass("phone")}
              />
              {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
            </div>
            <div>
              <textarea
                placeholder="Mensagem *"
                rows={4}
                value={form.message}
                onChange={(e) => handleChange("message", e.target.value)}
                className={inputClass("message")}
              />
              {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-colors disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {sending ? "A enviar..." : "Enviar Mensagem"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
