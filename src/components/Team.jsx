import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Award, Zap } from 'lucide-react';
import './Team.css';

const TEAM = [
  { 
    id: 0, 
    name: "Alex 'Vortex' Storm",
    role: "Chief Executive Officer", 
    image: "/images/team/ceo.webp.png",
    description: "The visionary architect behind the strategy. Alex leads with a bold and confident presence, driving the team towards digital excellence."
  },
  { 
    id: 1, 
    name: "Kaito 'Vision' Sato",
    role: "SEO Expert", 
    image: "/images/team/seo_specialist.webp.png",
    description: "Master of visibility. Kaito deciphers the algorithms to ensure your brand stands out where it matters most."
  },
  { 
    id: 2, 
    name: "Hiro 'The Architect' Chen",
    role: "Lead Developer", 
    image: "/images/team/developer.webp.png",
    description: "Turning complex code into seamless experiences. Hiro builds the backbone of our most ambitious digital projects."
  },
  { 
    id: 3, 
    name: "Luna 'Jester' Quinn",
    role: "Social Media Manager", 
    image: "/images/team/social_media_manager.webp.png",
    description: "The viral catalyst. Luna commands the digital stage, turning every interaction into a moment of engagement."
  }
];

const Team = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const containerRef = useRef(null);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % TEAM.length);
    setIsFlipped(false);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + TEAM.length) % TEAM.length);
    setIsFlipped(false);
  }, []);

  const toggleFlip = useCallback((index) => {
    if (index === activeIdx) {
      setIsFlipped(!isFlipped);
    } else {
      setActiveIdx(index);
      setIsFlipped(false);
    }
  }, [activeIdx, isFlipped]);

  return (
    <section className="team-section team-disk-theme" ref={containerRef}>
      <div className="team-interface">
        
        {/* Meet the Team Heading */}
        <div className="team-header-ui">
          <h2 className="team-main-heading">Meet the Team</h2>
          <div className="ui-label dark">THE COLLECTIVE</div>
          <div className="ui-line dark" />
        </div>

        {/* Disk Carousel */}
        <div className="team-disk-container">
          <div className="team-carousel">
            {TEAM.map((member, i) => {
              const diff = i - activeIdx;
              const isActive = i === activeIdx;
              
              let normalizedDiff = diff;
              if (diff > 1) normalizedDiff = diff - TEAM.length;
              if (diff < -1) normalizedDiff = diff + TEAM.length;

              const isVisible = Math.abs(normalizedDiff) <= 1;
              
              let style = {
                transform: `translateX(calc(${normalizedDiff * 85}%)) scale(${isActive ? 1.2 : 0.75}) translateY(${isActive ? '0' : '10%'})`,
                opacity: isVisible ? (isActive ? 1 : 0.6) : 0,
                filter: isVisible ? (isActive ? 'none' : 'blur(4px)') : 'none',
                zIndex: isActive ? 10 : 5,
                pointerEvents: isVisible ? 'auto' : 'none'
              };

              return (
                <div 
                  key={member.id} 
                  className={`team-disk-card ${isActive ? 'active' : ''} ${isActive && isFlipped ? 'is-flipped' : ''}`} 
                  style={style} 
                  onClick={() => toggleFlip(i)}
                >
                  <div className="disk-inner">
                    {/* Front Face: Image */}
                    <div className="disk-face disk-front">
                      <img src={member.image} alt={member.name} className="disk-img" />
                    </div>
                    
                    {/* Back Face: Navy Blue Info */}
                    <div className="disk-face disk-back">
                      <div className="back-content">
                        <span className="back-role">{member.role}</span>
                        <h3 className="back-name">{member.name}</h3>
                        <p className="back-desc">{member.description}</p>
                        <div className="back-accent" />
                      </div>
                    </div>
                  </div>
                  <div className="disk-shadow" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation UI */}
        <div className="team-nav-ui">
          <button className="nav-arrow prev dark" onClick={handlePrev}><ChevronLeft size={42} /></button>
          <div className="nav-indicators dark">
            {TEAM.map((_, i) => (
              <div key={i} className={`indicator ${i === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(i)} />
            ))}
          </div>
          <button className="nav-arrow next dark" onClick={handleNext}><ChevronRight size={42} /></button>
        </div>

        {/* Side Accents */}
        <div className="ui-side-decorator left dark">
          <Award size={20} />
          <span>LVL 99 AGENCY</span>
        </div>
        <div className="ui-side-decorator right dark">
          <Zap size={20} />
          <span>ROSTER MODE</span>
        </div>
      </div>
    </section>
  );
};

export default Team;
