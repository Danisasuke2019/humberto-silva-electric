const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-8">
    <div className="container mx-auto px-4 text-center">
      <p className="text-primary-foreground/60 text-sm">
        © {new Date().getFullYear()} Humberto Silva – Instalações Eléctricas Lda. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
