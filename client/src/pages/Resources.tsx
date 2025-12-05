import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { FileText, Book, Video, ExternalLink, Download } from "lucide-react";

export default function Resources() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="container text-center max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Patient Resources</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Curated tools, readings, and exercises to support your mental health journey between sessions.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container">
          
          {/* Crisis Support - Important! */}
          <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-destructive mb-2">In Crisis?</h3>
              <p className="text-muted-foreground">
                If you are experiencing a medical or psychiatric emergency, please call 911 or go to your nearest emergency room immediately.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Button variant="destructive" className="rounded-full">
                Call 988 (Suicide & Crisis Lifeline)
              </Button>
              <Button variant="outline" className="rounded-full border-destructive text-destructive hover:bg-destructive/10">
                Crisis Text Line: Text HOME to 741741
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Recommended Reading */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-primary/20 p-3 rounded-xl">
                    <Book className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="font-serif text-3xl text-foreground">Recommended Reading</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "The Body Keeps the Score",
                      author: "Bessel van der Kolk",
                      desc: "Essential reading for understanding how trauma affects the body and mind."
                    },
                    {
                      title: "Attached",
                      author: "Amir Levine & Rachel Heller",
                      desc: "A guide to understanding attachment theory and how it impacts adult relationships."
                    },
                    {
                      title: "Full Catastrophe Living",
                      author: "Jon Kabat-Zinn",
                      desc: "Using the wisdom of your body and mind to face stress, pain, and illness."
                    },
                    {
                      title: "Daring Greatly",
                      author: "Brené Brown",
                      desc: "How the courage to be vulnerable transforms the way we live, love, parent, and lead."
                    }
                  ].map((book, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-colors">
                      <h3 className="font-serif text-xl text-foreground mb-1">{book.title}</h3>
                      <p className="text-sm text-primary font-medium mb-3">{book.author}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{book.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Worksheets & Tools */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-primary/20 p-3 rounded-xl">
                    <FileText className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="font-serif text-3xl text-foreground">Worksheets & Tools</h2>
                </div>
                
                <div className="space-y-4">
                  {[
                    "Daily Mood Tracker",
                    "Cognitive Distortion Cheat Sheet",
                    "Grounding Techniques for Anxiety",
                    "Sleep Hygiene Checklist",
                    "Values Assessment Exercise"
                  ].map((tool, i) => (
                    <div key={i} className="flex items-center justify-between bg-white p-4 rounded-xl border border-border/50 hover:bg-secondary/10 transition-colors group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="bg-secondary/30 p-2 rounded-lg text-muted-foreground group-hover:text-primary transition-colors">
                          <Download className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-foreground">{tool}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-muted-foreground group-hover:text-primary">
                        Download PDF
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Meditation Audio */}
              <div className="bg-secondary/20 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Video className="w-5 h-5 text-primary-foreground" />
                  <h3 className="font-serif text-xl text-foreground">Guided Meditations</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "5-Minute Breathing Space",
                    "Body Scan for Sleep",
                    "Loving Kindness Practice",
                    "Anxiety Relief Visualization"
                  ].map((item, i) => (
                    <li key={i} className="bg-white/60 p-3 rounded-xl flex items-center justify-between hover:bg-white transition-colors cursor-pointer">
                      <span className="text-sm font-medium text-foreground/80">{item}</span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground" />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Community Links */}
              <div className="bg-white border border-border/50 rounded-3xl p-8 shadow-sm">
                <h3 className="font-serif text-xl text-foreground mb-6">Community Support</h3>
                <ul className="space-y-4">
                  <li>
                    <a href="#" className="text-primary hover:underline text-sm font-medium block mb-1">NAMI (National Alliance on Mental Illness)</a>
                    <p className="text-xs text-muted-foreground">Support groups and education.</p>
                  </li>
                  <li>
                    <a href="#" className="text-primary hover:underline text-sm font-medium block mb-1">Psychology Today</a>
                    <p className="text-xs text-muted-foreground">Articles and therapist directory.</p>
                  </li>
                  <li>
                    <a href="#" className="text-primary hover:underline text-sm font-medium block mb-1">Headspace / Calm</a>
                    <p className="text-xs text-muted-foreground">Recommended apps for mindfulness.</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
