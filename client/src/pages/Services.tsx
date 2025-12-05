import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Brain, Heart, Sparkles, Users, Sun, Anchor } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "individual",
      title: "Clinical Health Psychology",
      icon: <Brain className="w-8 h-8" />,
      description: "Specialized psychological support for individuals living with chronic health conditions.",
      details: [
        "Congenital Cardiac Conditions",
        "Chronic Pain Management",
        "Coping with long-term health issues",
        "Impact of physical health on mental wellbeing",
        "Acceptance and Commitment Therapy (ACT)"
      ]
    },
    {
      id: "couples",
      title: "Forensic Mental Health",
      icon: <Heart className="w-8 h-8" />,
      description: "Assessment and intervention for complex presentations within forensic contexts.",
      details: [
        "Risk assessment and management",
        "Complex trauma and personality difficulties",
        "Working with high-risk individuals",
        "Psychological input within forensic systems",
        "Dialectical Behavior Therapy (DBT) informed work"
      ]
    },
    {
      id: "trauma",
      title: "Trauma & Dissociation",
      icon: <Anchor className="w-8 h-8" />,
      description: "Specialist support for complex trauma, dissociation, and psychosis.",
      details: [
        "Understanding dissociative experiences",
        "Trauma-informed care",
        "Compassion Focused Therapy (CFT)",
        "Safety and stabilization",
        "Processing traumatic memories"
      ]
    },
    {
      id: "anxiety",
      title: "Neurodevelopmental Conditions",
      icon: <Sparkles className="w-8 h-8" />,
      description: "Support for individuals with ASD, ADHD, and Intellectual Disabilities.",
      details: [
        "Adapted psychological assessment",
        "Adapted CBT and interventions",
        "Support for families and carers",
        "Understanding neurodivergence",
        "Positive Behavioral Support"
      ]
    },
    {
      id: "group",
      title: "Child & Adolescent (CAMHS)",
      icon: <Users className="w-8 h-8" />,
      description: "Psychological support for children, young people, and their families.",
      details: [
        "Systemic intervention for families",
        "Emotional regulation for young people",
        "Support for anxiety and mood difficulties",
        "Parenting support",
        "Adolescent mental health"
      ]
    },
    {
      id: "holistic",
      title: "Holistic Wellness",
      icon: <Sun className="w-8 h-8" />,
      description: "Integrating mental health with physical and spiritual well-being.",
      details: [
        "Lifestyle and sleep hygiene coaching",
        "Nature-based therapy sessions",
        "Mind-body connection work",
        "Values alignment",
        "Creating a balanced life"
      ]
    }
  ];

  return (
    <Layout>
      {/* Header */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="container text-center max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Services Offered</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Comprehensive, evidence-based care tailored to your unique needs and goals for healing.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service) => (
              <div key={service.id} id={service.id} className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-border/50 hover:shadow-md transition-all duration-300 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-secondary/50 p-4 rounded-2xl text-primary-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <Link href="/contact">
                    <Button variant="ghost" className="rounded-full text-primary hover:text-primary-foreground hover:bg-secondary/50">
                      Book Now
                    </Button>
                  </Link>
                </div>
                
                <h3 className="font-serif text-3xl text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="bg-secondary/10 rounded-xl p-6">
                  <h4 className="font-medium text-foreground mb-4 text-sm uppercase tracking-wide">What we can work on:</h4>
                  <ul className="space-y-3">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Common questions about therapy and my practice.</p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How long is a typical session?",
                a: "Individual sessions are typically 50 minutes long. Couples sessions may be extended to 75 or 90 minutes depending on your needs."
              },
              {
                q: "Do you accept insurance?",
                a: "I am an out-of-network provider. This means I do not bill insurance directly, but I can provide you with a monthly superbill to submit to your insurance company for potential reimbursement."
              },
              {
                q: "How often should we meet?",
                a: "Most clients find that meeting weekly is most effective, especially in the beginning. As we make progress, we can discuss moving to bi-weekly or monthly maintenance sessions."
              },
              {
                q: "Is therapy confidential?",
                a: "Absolutely. What you share in therapy is protected by law and ethical codes. There are a few rare exceptions involving safety which we will discuss in our first session."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-border/30">
                <h3 className="font-serif text-xl text-foreground mb-3">{faq.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Ready to take the next step?</h2>
          <p className="text-xl opacity-90 mb-10 leading-relaxed">
            I invite you to schedule a free 15-minute phone consultation to discuss your needs and see if we are a good fit.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-full px-10 h-14 bg-white text-primary hover:bg-white/90 text-lg font-medium shadow-lg border-none">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
