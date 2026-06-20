import { useState, useEffect } from 'react';
import { ArrowRight, Facebook, MessageCircle } from 'lucide-react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const roles = ['Web Developer', 'App Developer', 'Student Developer'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const role = roles[currentRoleIndex];
    let charIndex = 0;
    let isDeleting = false;

    const timer = setInterval(() => {
      if (!isDeleting && charIndex < role.length) {
        setDisplayText(role.substring(0, charIndex + 1));
        charIndex++;
      } else if (isDeleting && charIndex > 0) {
        setDisplayText(role.substring(0, charIndex - 1));
        charIndex--;
      } else if (!isDeleting && charIndex === role.length) {
        setTimeout(() => {
          isDeleting = true;
        }, 2000);
      } else if (isDeleting && charIndex === 0) {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        isDeleting = false;
      }
    }, isDeleting ? 50 : 60);

    return () => clearInterval(timer);
  }, [currentRoleIndex]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 pb-20 flex items-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-cyber opacity-40 -z-10" />
      
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-20 -z-10 animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10 animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 fade-in-up">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-glow-lg leading-tight">
                Hi, I'm Pannhady
              </h1>
              
              <div className="h-20 flex items-center">
                <div className="text-2xl sm:text-3xl font-mono font-bold">
                  <span className="text-accent typing-text">{displayText}</span>
                </div>
              </div>

              <p className="text-lg text-foreground/80 leading-relaxed max-w-lg">
                I'm a passionate student developer who genuinely loves coding and building digital experiences. My specialty is web and app development, and I enjoy creating modern, interactive, and visually appealing projects while continuously learning new technologies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-glow flex items-center justify-center gap-2 group"
              >
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 border-2 border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-all duration-300 hover:shadow-lg hover:shadow-accent/50"
              >
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-8">
              <a
                href="https://facebook.com/Panyadee.Volarvongsa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-glow-cyan-sm rounded-lg hover:glow-cyan transition-all duration-300 hover:scale-110"
              >
                <Facebook size={20} className="text-accent" />
              </a>
              <a
                href="https://wa.me/856209341666"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-glow-cyan-sm rounded-lg hover:glow-cyan transition-all duration-300 hover:scale-110"
              >
                <MessageCircle size={20} className="text-accent" />
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center items-center fade-in-up stagger-1">
            <div className="relative w-full max-w-md">
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-transparent rounded-2xl blur-3xl" />
              
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden border-glow-cyan">
                <img
                  src="/manus-storage/photo_45cddf62.jpg"
                  alt="Pannhady Volarvongsa"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating accent lines */}
              <div className="absolute top-10 -left-10 w-20 h-1 bg-gradient-to-r from-accent to-transparent rounded-full opacity-60 animate-pulse" />
              <div className="absolute bottom-20 -right-10 w-24 h-1 bg-gradient-to-l from-accent to-transparent rounded-full opacity-60 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
