const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="container-narrow flex items-center justify-center">
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Portfolio. Built with passion.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
