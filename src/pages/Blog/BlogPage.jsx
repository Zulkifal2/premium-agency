import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BlogPostCard } from '../../components/ui/index.jsx';
import '../pages.css';
import './BlogPage.css';

gsap.registerPlugin(ScrollTrigger);

const BlogPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-in').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const posts = [
    {
      title: 'The Future of Web Assembly',
      date: 'Oct 12, 2026',
      summary: 'How WebAssembly is revolutionizing frontend computation and enabling desktop-tier experiences in the browser.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Mastering GSAP ScrollTrigger',
      date: 'Sep 28, 2026',
      summary: 'A comprehensive guide to building cinematic, highly-performant scroll animations for modern web applications.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Designing for Dark Mode First',
      date: 'Sep 15, 2026',
      summary: 'Why starting your design system in dark mode yields better aesthetics and reduces light-emittance fatigue.',
      image: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=800'
    },
  ];

  return (
    <div className="page-wrapper blog-page" ref={containerRef}>
      <section className="page-hero">
        <div className="container text-center fade-in">
          <h1>Insights &amp; News</h1>
          <p>Thoughts from our team on design, development, and digital strategy.</p>
        </div>
      </section>

      <section className="page-content container">
        <div className="blog-grid">
          {posts.map((post, i) => (
            <div key={i} className="fade-in">
              <BlogPostCard {...post} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
