import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Heart, Brain, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Serene therapy office with plants and natural light" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background"></div>
        </div>

        <div className="container relative z-10 pt-20">
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-sm border border-white/40 text-primary-foreground text-sm font-medium tracking-wide uppercase">
              Holistic Psychology Practice
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-medium text-foreground leading-[1.1] text-balance">
              Find Clarity, Balance, <br/>and <span className="italic text-primary-foreground">Inner Peace</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
              Dr. Rebecca Anthony is a highly skilled Clinical Psychologist based in Glasgow, specializing in Clinical Health Psychology, Trauma, and Neurodevelopmental conditions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-white hover:bg-primary/90 border-none">
                  Book a Consultation
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base bg-white/50 backdrop-blur-sm border-white/60 hover:bg-white/80">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Decorative organic shape */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-background z-10"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img 
                  src="/images/about-chair.jpg" 
                  alt="Comfortable therapy chair in sunlit corner" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block animate-in fade-in slide-in-from-bottom-4 delay-300 duration-700">
                <p className="font-serif text-xl italic text-foreground mb-2">"Sometimes it protects you, sometimes it hurts you."</p>
                <p className="text-sm text-muted-foreground font-medium">— Dr. Rebecca Anthony</p>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                A Sanctuary for Your Mind
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With extensive experience across diverse NHS settings, I provide highly specialist psychological assessment and interventions. My core expertise lies in Clinical Health Psychology (Cardiac & Chronic Pain), Forensic Mental Health, and Neurodevelopmental conditions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I integrate evidence-based therapies including CBT, DBT, ACT, and CFT to create a tailored approach for each individual. I am dedicated to providing compassionate care within a safe, non-judgmental space.
              </p>
              
              <div className="space-y-4 pt-4">
                {[
                  "HCPC Registered Clinical Psychologist",
                  "Specialist in Cardiac & Chronic Pain Psychology",
                  "Expertise in Trauma, Dissociation & Psychosis",
                  "Neurodevelopmental Assessment (ASD, ADHD)"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/20 p-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                <Link href="/about">
                  <a className="inline-flex items-center text-primary-foreground font-medium hover:underline underline-offset-4 group">
                    Read more about my approach <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-secondary/20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary-foreground font-medium tracking-wider uppercase text-sm mb-4 block">Areas of Focus</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">How I Can Help</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive psychological services designed to support you at every stage of your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain className="w-8 h-8 text-primary-foreground" />,
                title: "Clinical Health Psychology",
                desc: "Specialized support for managing chronic health conditions, pain, and cardiac issues.",
                link: "/services#individual"
              },
              {
                icon: <Heart className="w-8 h-8 text-primary-foreground" />,
                title: "Trauma & Dissociation",
                desc: "Evidence-based interventions for complex trauma, dissociation, and psychosis.",
                link: "/services#couples"
              },
              {
                icon: <Sparkles className="w-8 h-8 text-primary-foreground" />,
                title: "Neurodevelopmental Support",
                desc: "Assessment and support for ASD, ADHD, and Intellectual Disabilities across the lifespan.",
                link: "/services#anxiety"
              }
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 group">
                <div className="bg-secondary/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <Link href={service.link}>
                  <a className="text-primary-foreground font-medium text-sm hover:underline underline-offset-4">
                    Learn more
                  </a>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" className="rounded-full px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-white">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote / Break Section */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/services-abstract.jpg" 
            alt="Abstract calming art" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-primary/5 backdrop-blur-[1px]"></div>
        </div>
        
        <div className="container relative z-10 text-center max-w-4xl">
          <h2 className="font-serif text-4xl md:text-6xl text-foreground leading-tight italic">
            "The curious paradox is that when I accept myself just as I am, then I can change."
          </h2>
          <p className="mt-8 text-lg font-medium text-primary-foreground">— Carl Rogers</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="bg-secondary/30 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full translate-x-1/3 translate-y-1/3"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">Start Your Journey Today</h2>
              <p className="text-lg text-muted-foreground">
                Taking the first step can be the hardest. I offer a complimentary 15-minute phone consultation to see if we're a good fit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/contact">
                  <Button size="lg" className="rounded-full px-8 h-14 text-base bg-primary text-white hover:bg-primary/90 shadow-lg">
                    Schedule Consultation
                  </Button>
                </Link>
                <Link href="/resources">
                  <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base bg-white hover:bg-white/80">
                    Browse Resources
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
