import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useCreateContact } from "@workspace/api-client-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const createContact = useCreateContact();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await createContact.mutateAsync({
        data: {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          message: form.message.trim(),
        },
      });
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("Something went wrong. Please try again or contact us directly.");
    }
  };

  const contactDetails = [
    {
      icon: <Mail className="w-5 h-5 text-primary" />,
      label: "Email",
      value: "kaminiymeshram@gmail.com",
      href: "mailto:kaminiymeshram@gmail.com",
      testId: "contact-email",
    },
    {
      icon: <Phone className="w-5 h-5 text-primary" />,
      label: "Phone",
      value: "9881666002",
      href: "tel:9881666002",
      testId: "contact-phone",
    },
    {
      icon: <MapPin className="w-5 h-5 text-primary" />,
      label: "Address",
      value: "Plot No 3, Vaishali Nagar, Khat Road, Bhandara, MS 441904",
      href: "https://maps.google.com/?q=Vaishali+Nagar,Bhandara,Maharashtra",
      testId: "contact-address",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to transform your space? Let us start a conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <h3 className="font-serif text-2xl text-foreground">Contact Information</h3>

            {contactDetails.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Address" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 bg-card border border-border rounded-2xl hover:border-primary/50 transition-colors group"
                data-testid={item.testId}
              >
                <div className="mt-0.5 p-2 bg-primary/10 rounded-xl">{item.icon}</div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{item.label}</p>
                  <p className="text-foreground text-sm group-hover:text-primary transition-colors">{item.value}</p>
                </div>
              </a>
            ))}

            <div className="p-5 bg-card border border-border rounded-2xl">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Business Hours</p>
              <div className="space-y-1 text-sm text-foreground">
                <div className="flex justify-between">
                  <span>Monday – Saturday</span>
                  <span className="text-primary">9:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-muted-foreground">By Appointment</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-card border border-border rounded-3xl p-8"
          >
            <h3 className="font-serif text-2xl text-foreground mb-2">Send a Message</h3>
            <p className="text-muted-foreground text-sm mb-6">Your message will be saved and we will respond shortly.</p>

            {submitted && (
              <div className="mb-6 py-3 px-4 bg-primary/10 border border-primary/30 rounded-xl text-primary text-sm text-center">
                Your message has been saved. We will be in touch shortly!
              </div>
            )}

            {error && (
              <div className="mb-6 py-3 px-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5" data-testid="contact-form">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="input-contact-name"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="input-contact-email"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Your phone number (optional)"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="input-contact-phone"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="textarea-contact-message"
                />
              </div>
              <button
                type="submit"
                disabled={createContact.isPending}
                className="flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-full text-sm uppercase tracking-widest hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                data-testid="button-submit-contact"
              >
                <Send size={14} />
                {createContact.isPending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
