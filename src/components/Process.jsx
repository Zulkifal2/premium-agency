import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { number:'01', title:'Discover',   description:'We analyze your business, uncover opportunities, and map out user behavior to build a strong foundation for everything that follows.' },
  { number:'02', title:'Strategize', description:'Data drives our planning. We connect insights into a clear roadmap — precise, prioritized, and built to deliver measurable results.' },
  { number:'03', title:'Build',      description:'Design and engineering work in lockstep. Every component is crafted with intention, performance, and long-term scalability in mind.' },
  { number:'04', title:'Optimize',   description:'We measure, iterate, and improve continuously — turning your product into a high-performance engine that grows with your business.' },
];

const Process = () => {
  const sectionRef      = useRef(null);
  const headingWrapRef  = useRef(null);
  const word1Ref        = useRef(null);
  const word2Ref        = useRef(null);
  const contentLayoutRef= useRef(null);
  const lineFillRef     = useRef(null);
  const pulseRef        = useRef(null);
  const nodesRef        = useRef([]);
  const textsRef        = useRef([]);
  const visualsRef      = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=4500',
        scrub: 1.2,
        pin: true,
        anticipatePin: 1
      }
    });

    const w1 = word1Ref.current; 
    const w2 = word2Ref.current;
    const hWrap = headingWrapRef.current;
    const contentLayout = contentLayoutRef.current;
    
    gsap.set(hWrap, { y: 0, opacity: 1 });
    gsap.set(w1, { opacity: 0, scale: 2.8, y: '35vh', letterSpacing: '0px' });
    gsap.set(w2, { opacity: 0, scale: 2.8, y: '35vh', letterSpacing: '0px' });
    gsap.set(contentLayout, { opacity: 0 });
    gsap.set(lineFillRef.current, { height: '0vh' });
    gsap.set(pulseRef.current, { top: '20vh' });
    gsap.set(nodesRef.current, { scale: 1, borderColor: '#1e3a8a', backgroundColor: '#ffffff' });
    gsap.set(textsRef.current, { opacity: 0 });
    gsap.set(visualsRef.current, { opacity: 0 });

    tl.to(w1, { opacity: 1, scale: 2.5, duration: 0.6, ease: 'power3.out' }, 0);
    tl.to(w1, { y: '0vh', scale: 1, letterSpacing: '2px', duration: 1.2, ease: 'power3.inOut' }, 0.8);
    tl.to(w2, { opacity: 1, scale: 2.5, duration: 0.8, ease: 'power3.out' }, 1.6);
    tl.to(w2, { y: '0vh', scale: 1, letterSpacing: '2px', duration: 1.2, ease: 'power3.inOut' }, 2.6);
    tl.to({}, { duration: 1.5 }, 3.8); 
    tl.to(hWrap, { opacity: 0.85, duration: 0.4 }, 5.1);
    tl.to(hWrap, { y: '-25vh', opacity: 0, duration: 1.2, ease: 'power3.in' }, 5.3);

    tl.to(contentLayout, { opacity: 1, duration: 1.5, ease: 'power2.out' }, 5.5);

    tl.to(lineFillRef.current, { height: '60vh', ease: 'none', duration: 8 }, 7);
    tl.to(pulseRef.current,    { top: '80vh', ease: 'none', duration: 8 }, 7);

    const stepDuration = 8 / STEPS.length; 

    STEPS.forEach((step, i) => {
      const tStart = 7.0 + (i * stepDuration);
      const visQuery = gsap.utils.selector(visualsRef.current[i]);

      tl.to(nodesRef.current[i], { scale: 1.4, borderColor: '#f97316', backgroundColor: '#f97316', boxShadow: '0 0 15px 3px rgba(249,115,22,0.6)', duration: 0.3, ease: 'back.out(2)' }, tStart);

      tl.fromTo(textsRef.current[i], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, tStart);
      tl.fromTo(visualsRef.current[i], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, tStart);

      if (i === 0) { 
        tl.fromTo(visQuery('.disc-glass'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.5)' }, tStart + 0.2);
        tl.fromTo(visQuery('.disc-bar'), { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power2.out', transformOrigin: 'bottom' }, tStart + 0.4);
      } else if (i === 1) { 
        tl.fromTo(visQuery('.strat-node'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.4, ease: 'back.out(2)' }, tStart + 0.2);
        tl.fromTo(visQuery('.strat-line'), { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, stagger: 0.1, duration: 0.4, ease: 'power2.out', transformOrigin: 'left' }, tStart + 0.4);
      } else if (i === 2) { 
        tl.fromTo(visQuery('.build-block'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power2.out' }, tStart + 0.2);
      } else if (i === 3) { 
        tl.fromTo(visQuery('.opt-bar'), { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power2.out', transformOrigin: 'left' }, tStart + 0.2);
        tl.fromTo(visQuery('.opt-glow'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.5, duration: 0.6, ease: 'power2.out' }, tStart + 0.5);
      }

      if (i < STEPS.length - 1) {
        const tEnd = tStart + stepDuration - 0.2;
        tl.to(textsRef.current[i], { opacity: 0, y: -30, duration: 0.5, ease: 'power2.inOut' }, tEnd);
        tl.to(visualsRef.current[i], { opacity: 0, y: -30, duration: 0.5, ease: 'power2.inOut' }, tEnd);
        tl.to(nodesRef.current[i], { scale: 1, borderColor: 'rgba(15,23,42,0.5)', backgroundColor: '#fff', boxShadow: '0 0 0px rgba(249,115,22,0)', duration: 0.5 }, tEnd);
      }
    });

    tl.to({}, { duration: 2.0 }, 15.0); 
    
    const pST = tl.scrollTrigger;
    return () => { pST && pST.kill(); tl.kill(); };
  }, []);

  return (
    <section className="proc-section" ref={sectionRef} id="process">
      <div className="proc-pin-wrap">
        <div className="proc-heading-wrap" ref={headingWrapRef}>
          <h2 className="proc-word word-1" ref={word1Ref}>Intelligent</h2>
          <h2 className="proc-word word-2" ref={word2Ref}>Growth System</h2>
        </div>

        <div className="proc-content-layout" ref={contentLayoutRef}>
          <div className="proc-track-bg" />
          <div className="proc-track-fill" ref={lineFillRef} />
          <div className="proc-pulse" ref={pulseRef}></div>

          {STEPS.map((s, i) => (
             <div className="proc-node" key={`node-${i}`} ref={el => nodesRef.current[i] = el} style={{ top: `${20 + i * 20}vh` }} />
          ))}

          <div className="proc-text-container">
            {STEPS.map((s, i) => (
              <div className="proc-text-item" key={`text-${i}`} ref={el => textsRef.current[i] = el}>
                <span className="proc-step-num">{s.number}</span>
                <h3 className="proc-step-title">{s.title}</h3>
                <p className="proc-step-desc">{s.description}</p>
              </div>
            ))}
          </div>

          <div className="proc-visual-container">
            {STEPS.map((s, i) => (
              <div className="proc-visual-item" key={`vis-${i}`} ref={el => visualsRef.current[i] = el}>
                  {i === 0 && (
                     <div className="proc-vis-discover">
                       <div className="disc-glass" />
                       <div className="disc-chart">
                         <div className="disc-bar" />
                         <div className="disc-bar" />
                         <div className="disc-bar" />
                       </div>
                     </div>
                  )}
                  {i === 1 && (
                     <div className="proc-vis-strategize">
                       <div className="strat-node" />
                       <div className="strat-node" />
                       <div className="strat-node" />
                       <div className="strat-line" />
                       <div className="strat-line" />
                     </div>
                  )}
                  {i === 2 && (
                     <div className="proc-vis-build">
                       <div className="build-block" />
                       <div className="build-block" />
                       <div className="build-block" />
                       <div className="build-block" />
                     </div>
                  )}
                  {i === 3 && (
                     <div className="proc-vis-optimize">
                       <div className="opt-track"><div className="opt-bar" style={{width: '60%'}}/></div>
                       <div className="opt-track"><div className="opt-bar" style={{width: '85%'}}/></div>
                       <div className="opt-track"><div className="opt-bar" style={{width: '40%'}}/></div>
                       <div className="opt-glow" />
                     </div>
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
