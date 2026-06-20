import { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  percentage: number;
  category: 'coding' | 'professional';
}

const skills: Skill[] = [
  { name: 'HTML', percentage: 96, category: 'coding' },
  { name: 'CSS', percentage: 92, category: 'coding' },
  { name: 'JavaScript', percentage: 40, category: 'coding' },
  { name: 'Python', percentage: 75, category: 'coding' },
  { name: 'UI/UX Design', percentage: 78, category: 'professional' },
  { name: 'App Development', percentage: 72, category: 'professional' },
  { name: 'GitHub', percentage: 63, category: 'professional' },
];

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const [displayPercentage, setDisplayPercentage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let current = 0;
    const timer = setInterval(() => {
      if (current < skill.percentage) {
        current += Math.ceil(skill.percentage / 30);
        setDisplayPercentage(Math.min(current, skill.percentage));
      } else {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [isVisible, skill.percentage]);

  return (
    <div ref={ref} className="fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-foreground">{skill.name}</span>
        <span className="text-accent font-mono text-sm">{displayPercentage}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden border border-border">
        <div
          className="h-full bg-gradient-to-r from-accent to-blue-400 rounded-full transition-all duration-500 ease-out glow-cyan-sm"
          style={{ width: isVisible ? `${skill.percentage}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const codingSkills = skills.filter((s) => s.category === 'coding');
  const professionalSkills = skills.filter((s) => s.category === 'professional');

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10 -z-10">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663707136875/7ZbHEoa4TkR5eSU7HKvqyA/skills-visual-ADSSqQfDGKRGVugvX2.webp"
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-cyber opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-glow-lg mb-4">
            My <span className="text-accent">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Coding Skills */}
          <div className="card-glow fade-in-up stagger-1">
            <h3 className="text-2xl font-bold text-accent mb-8 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-accent to-transparent rounded-full" />
              Coding Skills
            </h3>
            <div className="space-y-6">
              {codingSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>

          {/* Professional Skills */}
          <div className="card-glow fade-in-up stagger-2">
            <h3 className="text-2xl font-bold text-accent mb-8 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-accent to-transparent rounded-full" />
              Professional Skills
            </h3>
            <div className="space-y-6">
              {professionalSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index + codingSkills.length} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
