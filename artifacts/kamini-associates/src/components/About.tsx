import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import logoPath from "@assets/ChatGPT_Image_May_9,_2026,_02_22_02_PM_1778856099954.png";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            <div className="flex items-center gap-4">
              <img src={logoPath} alt="Kamini Associates Logo" className="w-16 h-16 object-contain" />
              <div>
                <h3 className="font-serif text-2xl text-foreground">Kamini Yashraj Meshram</h3>
                <p className="text-primary text-sm uppercase tracking-widest mt-1">Founder, Kamini Associates Pvt. Ltd.</p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed text-base">
              With a deep passion for creating spaces that reflect personal stories, Kamini Yashraj Meshram founded Kamini Associates with a single purpose — to bring elegance and intention to every interior. Each project is approached as a bespoke collaboration, combining your vision with timeless design sensibility.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              Based in Bhandara, Maharashtra, the studio serves clients across the region with services spanning residential and commercial interiors — from intimate living rooms to expansive office environments. Every space tells a story, and we are here to help you tell yours beautifully.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="text-3xl font-serif text-primary font-semibold mb-1">5+</div>
                <p className="text-muted-foreground text-sm">Years of Excellence</p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="text-3xl font-serif text-primary font-semibold mb-1">50+</div>
                <p className="text-muted-foreground text-sm">Projects Completed</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Visit Our Portfolio Online</p>
              <a
                href="https://kaminiymeshram.wixsite.com/kamini-associates"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline text-sm"
                data-testid="link-wix-portfolio"
              >
                <ExternalLink size={14} />
                kaminiymeshram.wixsite.com/kamini-associates
              </a>
              <a
                href="https://sites.google.com/view/kaminiassociates/project-page"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline text-sm"
                data-testid="link-google-portfolio"
              >
                <ExternalLink size={14} />
                sites.google.com/view/kaminiassociates/project-page
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Award className="text-primary w-6 h-6" />
              <h3 className="font-serif text-xl text-foreground">Business Registration Certificate</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-2">
              Kamini Associates Pvt. Ltd. is a government-registered MSME enterprise under the Udyam Registration scheme.
            </p>
            <div
              className="w-full rounded-2xl overflow-hidden border border-border bg-card shadow-lg"
              style={{ height: "600px" }}
              data-testid="about-certificate-embed"
            >
              <iframe
                src="/udyam-certificate.pdf"
                title="Udyam Registration Certificate"
                className="w-full h-full"
                style={{ border: "none" }}
              />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Udyam Registration No: UDYAM-UP-50-0168232
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
