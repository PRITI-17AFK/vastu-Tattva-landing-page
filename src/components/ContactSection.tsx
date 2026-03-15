import { Phone, MessageCircle, Mail } from "lucide-react";
import FadeInSection from "./FadeInSection";

interface ContactSectionProps {
  title: string;
  subtitle: string;
}

const ContactSection = ({ title, subtitle }: ContactSectionProps) => (
  <section className="py-20 bg-primary text-primary-foreground">
    <div className="container text-center">
      <FadeInSection>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10 font-body">{subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+919999999999"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:scale-105 transition-transform"
          >
            <Phone size={18} /> Phone
          </a>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:scale-105 transition-transform"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a
            href="mailto:contact@avinashguruji.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-colors"
          >
            <Mail size={18} /> Email
          </a>
        </div>
      </FadeInSection>
    </div>
  </section>
);

export default ContactSection;
