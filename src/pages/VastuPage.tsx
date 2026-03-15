import { Home, Building2, Factory, CheckCircle, Clock, Shield, Leaf, Award, Users, MessageCircle } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import vastuBg from "@/assets/vastu-hero-bg.jpg";

const services = [
  {
    icon: Home,
    title: "Residential Vastu",
    desc: "Guidance for creating balanced and harmonious home environments.",
    items: [
      "Home selection guidance",
      "Room placement planning",
      "Energy balance through elements and colours",
      "Complete home harmonisation",
      "Renovation-based Vastu corrections",
    ],
  },
  {
    icon: Building2,
    title: "Commercial Vastu",
    desc: "Helping offices and business spaces improve productivity and positive energy flow.",
    items: [
      "Office layout planning",
      "Cabin and workstation alignment",
      "Meeting room placement",
      "Retail and showroom optimisation",
      "Hospitality space alignment",
    ],
  },
  {
    icon: Factory,
    title: "Industrial Vastu",
    desc: "Supporting efficient operations and workflow within industrial environments.",
    items: [
      "Factory layout assessment",
      "Machinery placement guidance",
      "Production flow alignment",
      "Storage and dispatch planning",
      "Expansion planning",
    ],
  },
];

const whyChoose = [
  { icon: Clock, text: "25+ years of Vastu consultation experience" },
  { icon: Shield, text: "Expertise in traditional Vastu principles and energy sciences" },
  { icon: Leaf, text: "Practical solutions requiring minimal structural changes" },
  { icon: Award, text: "Experience across residential, commercial and industrial sectors" },
  { icon: Users, text: "Ethical and transparent consultation approach" },
];

const testimonials = [
  "Our home felt calmer and more balanced after applying the suggested Vastu remedies.",
  "The alignment of our office layout improved team flow and productivity.",
];

const faqs = [
  {
    q: "Can a Vastu consultation be done remotely?",
    a: "Yes. Remote consultations can be conducted using layout plans and property details.",
  },
  {
    q: "Do Vastu remedies require major structural changes?",
    a: "Most remedies are practical and designed to work within existing layouts.",
  },
];

const VastuPage = () => (
  <main>
    {/* Hero */}
    <section
      className="relative flex items-center justify-center text-center min-h-[85vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${vastuBg})` }}
    >
      <div className="absolute inset-0 bg-primary/75" />
      <div className="relative z-10 container py-20 px-4">
        <FadeInSection>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
            Creating Balanced Spaces Through the Wisdom of Vastu
          </h1>
          <p className="text-primary-foreground/85 max-w-2xl mx-auto text-lg md:text-xl font-body mb-10">
            With more than 25 years of experience, Avinash Guruji provides practical Vastu consultation for homes, offices and commercial spaces, helping create environments that support harmony, productivity and positive energy. He also offers astrology guidance for important life decisions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-lg bg-vastu text-vastu-foreground font-semibold hover:scale-105 transition-transform text-base"
            >
              Book Vastu Consultation
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-primary-foreground/40 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors text-base"
            >
              <MessageCircle size={18} /> WhatsApp Now
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>

    {/* About */}
    <section className="py-20">
      <div className="container max-w-3xl">
        <FadeInSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6 text-center">
            Aligning Spaces with Purpose and Energy
          </h2>
          <div className="space-y-4 text-foreground/85 font-body leading-relaxed">
            <p>
              With more than 25 years of experience in Vastu consultation, Avinash Guruji helps individuals, families and businesses align their spaces according to the principles of Vastu Shastra.
            </p>
            <p>
              Through his specialised practice Vastu Tattva, he studies directional strengths, spatial flow and energy balance to identify imbalances and suggest practical solutions that support harmony and progress.
            </p>
            <p>
              His consultations focus on creating environments that support peaceful homes, productive workplaces and smooth business operations.
            </p>
            <p>
              In addition to Vastu consultation, Guruji is also an experienced astrologer practicing Vedic Astrology and KP method, which allows him to understand the relationship between people, spaces and life patterns from a holistic perspective.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 bg-muted/50">
      <div className="container">
        <FadeInSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Vastu Services
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <FadeInSection key={s.title} delay={i * 0.1}>
              <div className="bg-card rounded-xl border border-border p-8 h-full">
                <div className="w-12 h-12 rounded-lg bg-vastu/10 flex items-center justify-center mb-5">
                  <s.icon className="text-vastu" size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary mb-2">{s.title}</h3>
                <p className="text-foreground/80 font-body mb-5">{s.desc}</p>
                <h4 className="text-sm font-semibold text-primary mb-3 font-body">Services Include</h4>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground/80 font-body">
                      <CheckCircle size={14} className="text-vastu mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose */}
    <section className="py-20">
      <div className="container">
        <FadeInSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Why Choose Vastu Tattva
          </h2>
        </FadeInSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {whyChoose.map((item, i) => (
            <FadeInSection key={i} delay={i * 0.08}>
              <div className="flex items-start gap-3 p-4">
                <item.icon size={20} className="text-vastu shrink-0 mt-0.5" />
                <span className="text-foreground/85 font-body text-sm">{item.text}</span>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 bg-muted/50">
      <div className="container max-w-3xl">
        <FadeInSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
            Client Experiences
          </h2>
        </FadeInSection>
        <div className="space-y-6">
          {testimonials.map((t, i) => (
            <FadeInSection key={i} delay={i * 0.15}>
              <blockquote className="border-l-4 border-vastu pl-6 py-2 text-foreground/80 italic font-body text-lg">
                "{t}"
              </blockquote>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* FAQs */}
    <section className="py-20">
      <div className="container max-w-3xl">
        <FadeInSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-10 text-center">FAQs</h2>
        </FadeInSection>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <FadeInSection key={i} delay={i * 0.1}>
              <div>
                <h3 className="font-display text-lg font-semibold text-primary mb-2">{faq.q}</h3>
                <p className="text-foreground/80 font-body">{faq.a}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* Contact */}
    <div id="contact">
      <ContactSection
        title="Align Your Space with Balance and Purpose"
        subtitle="Connect with Avinash Guruji for professional Vastu consultation."
      />
    </div>

    <Footer />
  </main>
);

export default VastuPage;
