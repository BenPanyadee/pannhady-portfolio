import { CheckCircle } from 'lucide-react';

interface JourneyItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

const journeyItems: JourneyItem[] = [
  {
    id: 1,
    title: 'High School Student',
    subtitle: 'Current',
    description: 'Pursuing education while developing passion for coding and technology.',
    icon: '01',
  },
  {
    id: 2,
    title: 'Cambridge IGCSE Curriculum',
    subtitle: 'Academic Journey',
    description: 'Following Cambridge International General Certificate of Secondary Education with focus on STEM subjects.',
    icon: '02',
  },
  {
    id: 3,
    title: 'Self-Taught Development',
    subtitle: 'Learning Path',
    description: 'Started learning web development through online resources, tutorials, and hands-on projects.',
    icon: '03',
  },
  {
    id: 4,
    title: 'Personal Projects & Learning',
    subtitle: 'Growth',
    description: 'Building real-world projects, experimenting with new technologies, and continuously improving skills.',
    icon: '04',
  },
];

function JourneyCard({ item, index }: { item: JourneyItem; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <div className="fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className={`flex gap-8 items-center ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Content */}
        <div className="flex-1">
          <div className="card-glow hover-glow">
            <div className="flex items-start gap-4">
              <div className="text-2xl font-bold text-accent/50">{item.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-accent mb-1">{item.title}</h3>
                <p className="text-sm text-foreground/60 mb-3">{item.subtitle}</p>
                <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline dot */}
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 bg-accent rounded-full border-2 border-background glow-cyan-sm" />
          {index < journeyItems.length - 1 && (
            <div className="w-1 h-24 bg-gradient-to-b from-accent to-transparent mt-2" />
          )}
        </div>

        {/* Spacer for layout */}
        <div className="flex-1 hidden lg:block" />
      </div>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-glow-lg mb-4">
            My <span className="text-accent">Journey</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {journeyItems.map((item, index) => (
              <JourneyCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
