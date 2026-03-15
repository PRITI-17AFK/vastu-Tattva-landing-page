import { Heart, Briefcase, Users, Compass, Star, Shield, Clock, Award, CheckCircle, MessageCircle } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import astroBg from "@/assets/astrology-hero-bg.jpg";

const services = [
  {
    icon: Heart,
    title: "Marriage and Compatibility Consultation",
    desc: "Marriage is one of life's most important decisions. Through detailed Kundli analysis, Avinash Guruji evaluates compatibility between two individuals using both Vedic astrology principles and the KP method.",
    who: "Individuals or families seeking guidance for marriage compatibility and relationship harmony.",
    benefits: [
      "Accurate Kundli matching",
      "Understanding emotional compatibility",
      "Identifying potential relationship challenges",
      "Insights into long-term marital harmony",
      "Confidence in marriage decisions",
    ],
  },
  {
    icon: Briefcase,
    title: "Career and Financial Astrology",
    desc: "Career and financial decisions often involve uncertainty. Through detailed horoscope analysis, Guruji helps individuals understand their professional strengths and favourable opportunities.",
    benefits: [
      "Understanding natural career strengths",
      "Identifying favourable career directions",
      "Timing insights for job changes or business decisions",
      "Awareness of financial cycles",
      "Greater clarity in professional planning",
    ],
  },
  {
    icon: Users,
    title: "Relationship Guidance",
    desc: "Guruji provides calm and compassionate guidance for individuals and couples facing relationship challenges or emotional confusion.",
    benefits: [
      "Understanding relationship dynamics",
      "Improving communication",
      "Restoring emotional balance",
      "Clarity during relationship crossroads",
      "Strengthening long-term harmony",
    ],
  },
  {
    icon: Compass,
    title: "Life Path and Yearly Forecast",
    desc: "Astrology can offer insights into upcoming life phases and opportunities. Guruji helps individuals understand planetary cycles and personal growth periods.",
    benefits: [
      "Yearly horoscope insights",
      "Awareness of life cycles",
      "Clarity in decision making",
      "Emotional balance",
      "Preparation for future opportunities",
    ],
  },
];

const whyConsult = [
  { icon: Clock, text: "More than 25 years of astrology consultation experience" },
  { icon: Star, text: "Expertise in Vedic Astrology and KP method" },
  { icon: Shield, text: "Clear and patient explanations" },
  { icon: Award, text: "Practical remedies suited for modern lifestyles" },
  { icon: CheckCircle, text: "Ethical guidance without fear-based predictions" },
  { icon: Users, text: "Trusted by individuals and families across India and abroad" },
];

const testimonials = [
  "Guruji's marriage guidance helped our family make a decision with confidence and peace.",
  "His insights about my career direction gave me clarity and helped me make better professional decisions.",
];

const faqs = [
  {
    q: "Do you offer online astrology consultations?",
    a: "Yes. Consultations are available through phone or video sessions.",
  },
  {
    q: "What details are required for an astrology consultation?",
    a: "Date of birth, time of birth and place of birth are required for accurate horoscope analysis.",
  },
];

const AstrologyPage = () => (
  <main>
    {/* Hero */}
    <section
      className="relative flex items-center justify-center text-center min-h-[85vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${astroBg})` }}
    >
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 container py-20 px-4">
        <FadeInSection>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
            Empowering Lives Through the Light of Astrology
          </h1>
          <p className="text-primary-foreground/85 max-w-2xl mx-auto text-lg md:text-xl font-body mb-10">
            With more than 25 years of experience, Avinash Guruji offers thoughtful astrology guidance to help individuals and families gain clarity in relationships, career decisions and life direction. He also provides Vastu consultation for aligning homes and workplaces with positive energy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:scale-105 transition-transform text-base"
            >
              Consult Now
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-primary-foreground/40 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors text-base"
            >
              <MessageCircle size={18} /> WhatsApp for Guidance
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
            Guiding Life Decisions Through Astrology and Vastu
          </h2>
          <div className="space-y-4 text-foreground/85 font-body leading-relaxed">
            <p>
              With more than 25 years of experience in astrology consultation, Avinash Guruji is known for his calm guidance, ethical approach and deep understanding of traditional spiritual sciences.
            </p>
            <p>
              His astrology practice combines the depth of Vedic Astrology with the precision of the KP method, helping individuals gain meaningful insights into life decisions related to marriage compatibility, relationships, career direction and financial growth.
            </p>
            <p>
              Over the years, individuals and families across India and abroad have trusted his guidance during important phases of life. His consultations focus on helping people make confident decisions and find emotional clarity.
            </p>
            <p>
              Alongside astrology guidance, Guruji also leads Vastu Tattva, where he offers Vastu consultation for homes, offices and commercial spaces to support balanced and harmonious environments.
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
            Astrology Services
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <FadeInSection key={s.title} delay={i * 0.1}>
              <div className="bg-card rounded-xl border border-border p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center">
                    <s.icon className="text-secondary" size={22} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">{s.title}</h3>
                </div>
                <p className="text-foreground/80 font-body mb-3">{s.desc}</p>
                {s.who && (
                  <p className="text-sm text-muted-foreground font-body mb-4 italic">
                    <strong>Who Can Benefit:</strong> {s.who}
                  </p>
                )}
                <h4 className="text-sm font-semibold text-primary mb-2 font-body">Benefits</h4>
                <ul className="space-y-1.5">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-foreground/80 font-body">
                      <CheckCircle size={14} className="text-secondary mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* Why Consult */}
    <section className="py-20">
      <div className="container">
        <FadeInSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Why Consult Avinash Guruji?
          </h2>
        </FadeInSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {whyConsult.map((item, i) => (
            <FadeInSection key={i} delay={i * 0.08}>
              <div className="flex items-start gap-3 p-4">
                <item.icon size={20} className="text-secondary shrink-0 mt-0.5" />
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
              <blockquote className="border-l-4 border-secondary pl-6 py-2 text-foreground/80 italic font-body text-lg">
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
        title="Begin Your Journey Towards Clarity"
        subtitle="Connect with Avinash Guruji for personalised astrology guidance."
      />
    </div>

    <Footer />
  </main>
);

export default AstrologyPage;
