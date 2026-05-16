import { ExternalLink } from "lucide-react";
import logoPath from "@assets/ChatGPT_Image_May_9,_2026,_02_22_02_PM_1778856099954.png";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoPath} alt="Logo" className="w-10 h-10 object-contain" />
              <span className="font-serif text-lg font-semibold text-foreground tracking-wider">KAMINI ASSOCIATES</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Designing elegant living spaces with care, creativity, and a personal touch. Bhandara, Maharashtra.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", id: "#home" },
                { label: "Gallery", id: "#gallery" },
                { label: "Plans", id: "#plans" },
                { label: "About", id: "#about" },
                { label: "Contact", id: "#contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>kaminiymeshram@gmail.com</li>
              <li>9881666002</li>
              <li className="leading-relaxed">Plot No 3, Vaishali Nagar,<br />Khat Road, Bhandara, MS 441904</li>
              <li className="flex flex-col gap-1 pt-2">
                <a
                  href="https://kaminiymeshram.wixsite.com/kamini-associates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline text-xs"
                >
                  <ExternalLink size={12} /> Wix Portfolio
                </a>
                <a
                  href="https://sites.google.com/view/kaminiassociates/project-page"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline text-xs"
                >
                  <ExternalLink size={12} /> Google Sites Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()} Kamini Associates Pvt. Ltd. All rights reserved. &mdash; Designing Elegant Living
          </p>
        </div>
      </div>
    </footer>
  );
}
