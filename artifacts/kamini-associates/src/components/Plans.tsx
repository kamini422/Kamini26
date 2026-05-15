import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "₹10,000 – ₹15,000",
    description: "Essential design concepts for smaller spaces.",
    features: [
      "Initial Consultation",
      "Space Planning",
      "Color Palette Selection",
      "Furniture Layout",
      "1 Revision"
    ]
  },
  {
    name: "Standard",
    price: "₹15,000 – ₹22,000",
    description: "Comprehensive design for entire homes.",
    isPopular: true,
    features: [
      "Everything in Basic",
      "3D Renderings",
      "Material Selection",
      "Lighting Plan",
      "Custom Cabinetry Design",
      "3 Revisions"
    ]
  },
  {
    name: "Premium",
    price: "₹22,000 – ₹30,000",
    description: "The ultimate luxury concierge experience.",
    features: [
      "Everything in Standard",
      "Project Management",
      "Vendor Coordination",
      "Art & Decor Sourcing",
      "Final Styling & Installation",
      "Unlimited Revisions"
    ]
  }
];

export default function Plans() {
  return (
    <section id="plans" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Design Packages</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tailored design solutions to match your vision and investment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className={`relative rounded-3xl p-8 bg-background border ${
                plan.isPopular ? "border-primary shadow-lg shadow-primary/20" : "border-border"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs uppercase tracking-widest font-medium">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-serif text-foreground mb-2">{plan.name}</h3>
              <div className="text-3xl text-primary mb-4">{plan.price}</div>
              <p className="text-sm text-muted-foreground mb-8">{plan.description}</p>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`block w-full py-3 rounded-full text-center text-sm uppercase tracking-widest transition-all ${
                  plan.isPopular 
                    ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                    : "bg-card text-foreground hover:bg-muted"
                }`}
              >
                Inquire Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
