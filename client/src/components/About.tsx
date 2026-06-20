import { Code, Zap, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-glow-lg mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent mx-auto rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main About Card */}
          <div className="lg:col-span-2 fade-in-up stagger-1">
            <div className="card-glow">
              <div className="flex gap-4 mb-6">
                <div className="accent-line" />
                <div>
                  <h3 className="text-2xl font-bold text-accent mb-2">Student Developer</h3>
                  <p className="text-foreground/60 text-sm">Cambridge IGCSE Curriculum</p>
                </div>
              </div>

              <p className="text-foreground/80 leading-relaxed mb-6">
                I am a passionate student developer who genuinely loves coding and building digital experiences. My journey in development started with curiosity about how things work, and it has evolved into a genuine passion for creating beautiful, functional, and user-centric digital solutions.
              </p>

              <p className="text-foreground/80 leading-relaxed mb-6">
                What drives me is the ability to transform ideas into interactive experiences. I believe that great code is not just about functionality—it's about creating something that makes people's lives easier and more enjoyable. Every project I work on is an opportunity to learn, grow, and push the boundaries of what I can create.
              </p>

              <p className="text-foreground/80 leading-relaxed">
                I'm constantly exploring new technologies, best practices, and design patterns. My self-taught journey has taught me the importance of persistence, continuous learning, and adapting to the ever-evolving tech landscape. I'm excited about the future and the possibilities that lie ahead in the world of development.
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="space-y-6 fade-in-up stagger-2">
            {/* Card 1 */}
            <div className="card-glow hover-glow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Code className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Passionate Coder</h4>
                  <p className="text-sm text-foreground/60">Love building with code</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card-glow hover-glow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Zap className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Fast Learner</h4>
                  <p className="text-sm text-foreground/60">Always exploring new tech</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="card-glow hover-glow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <BookOpen className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Self-Taught</h4>
                  <p className="text-sm text-foreground/60">Continuous learning mindset</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
