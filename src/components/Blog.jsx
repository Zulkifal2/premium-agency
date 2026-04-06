import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import './Blog.css';

const Blog = () => {
  const sectionRef = useRef(null);

  const posts = [
    {
      title: 'The Shift from Monolithic to Composable Architecture',
      category: 'Engineering',
      date: 'Oct 12, 2024',
      image: '/images/blog_abstract_tech_1774688789300.png'
    },
    {
      title: 'Designing for Trust in Financial Technology',
      category: 'UX Design',
      date: 'Sep 28, 2024',
      image: '/images/portfolio_ui_mockup_1774688750856.png'
    },
    {
      title: 'Why Growth Requires Technical SEO Foundations',
      category: 'Strategy',
      date: 'Aug 15, 2024',
      image: '/images/blog_abstract_tech_1774688789300.png'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-card', {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15,
        scrollTrigger: {
          trigger: '.blog-grid',
          start: 'top 80%'
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="blog-section section-padding" ref={sectionRef}>
      <div className="container">
        
        <div className="blog-header">
          <div className="section-label"><span>Insights</span></div>
          <h2>Agency Perspectives.</h2>
          <div className="blog-header-end">
             <button className="btn btn-navy">All Articles</button>
          </div>
        </div>

        <div className="blog-grid">
          {posts.map((post, index) => (
            <div className="blog-card" key={index}>
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-date">{post.date}</span>
                </div>
                <h3>{post.title}</h3>
                <a href="#" className="read-more">Read Article <ArrowRight size={16} /></a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
