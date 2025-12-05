import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="container text-center max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">About Dr. Rebecca Anthony</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Dedicated to helping individuals navigate life's complexities with compassion, expertise, and a deep respect for the human experience.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Image Column */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-8">
                <div className="rounded-2xl overflow-hidden shadow-xl aspect-[3/4]">
                  <img 
                    src="/images/office-reception.jpg" 
                    alt="Dr. Rebecca Anthony's welcoming office" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50">
                  <h3 className="font-serif text-xl mb-4 text-foreground">Credentials</h3>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <GraduationCap className="w-5 h-5 text-primary shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-foreground">Doctorate in Clinical Psychology (DClinPsy)</p>
                        <p className="text-sm text-muted-foreground">University of Glasgow</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <Award className="w-5 h-5 text-primary shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-foreground">HCPC Registered Clinical Psychologist</p>
                        <p className="text-sm text-muted-foreground">PYL047598</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <BookOpen className="w-5 h-5 text-primary shrink-0 mt-1" />
                      <div>
                        <p className="font-medium text-foreground">MSc Clinical Psychology</p>
                        <p className="text-sm text-muted-foreground">University of Groningen, Netherlands</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Text Column */}
            <div className="lg:col-span-7 space-y-8 text-lg text-muted-foreground leading-relaxed">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">My Philosophy</h2>
              <p>
                I believe that therapy is a collaborative journey. It is not about "fixing" you, but rather about uncovering the strengths and resilience that already exist within you. My practice is grounded in the belief that every individual deserves to feel heard, understood, and empowered.
              </p>
              <p>
                I am a highly skilled Clinical Psychologist with extensive experience across diverse and complex NHS settings. My work focuses on Clinical Health Psychology (specializing in cardiac, Chronic Pain, and general health) and Forensic Mental Health. I also have significant experience working with neurodevelopmental conditions (ASD, ADHD & Intellectual Disabilities) and CAMHS. I currently work with the Scottish Adult Congenital Cardiac Service (SACCS) at NHS Golden Jubilee.
              </p>

              <h2 className="font-serif text-3xl md:text-4xl text-foreground pt-8 mb-6">Why "Biophilic" Therapy?</h2>
              <p>
                You might notice the emphasis on nature in my office and website. This is intentional. Research consistently shows that connection to nature reduces stress, lowers blood pressure, and improves mood.
              </p>
              <p>
                My doctoral research, titled "Sometimes it protects you, sometimes it hurts you," explored the complex interplay between trauma, dissociative experiences, and psychosis. This academic background informs my clinical practice, allowing me to work effectively with complex presentations. I am trained in advanced psychological assessment and evidence-based interventions including CBT, DBT, ACT, and CFT.
              </p>

              <div className="bg-secondary/20 p-8 rounded-2xl border-l-4 border-primary my-8">
                <p className="italic text-foreground font-serif text-xl">
                  "My goal is to provide a safe harbor where you can drop your anchor, rest, and repair before setting sail again."
                </p>
              </div>

              <h2 className="font-serif text-3xl md:text-4xl text-foreground pt-8 mb-6">What to Expect</h2>
              <p>
                In our first few sessions, we will focus on building trust and understanding your story. I provide a non-judgmental space where all parts of you are welcome—the messy, the confused, the hopeful, and the afraid.
              </p>
              <p>
                Together, we will identify patterns that may be holding you back and develop practical tools to help you cope with stress and regulate your emotions. But beyond symptom relief, we will work towards deep, lasting change that allows you to live a life of greater meaning and connection.
              </p>

              <div className="pt-8">
                <Link href="/contact">
                  <Button size="lg" className="rounded-full px-8 bg-primary text-white hover:bg-primary/90">
                    Schedule a Consultation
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
