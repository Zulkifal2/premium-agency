import React from 'react';
import './ui.css';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  return (
    <button className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`ui-card ${className}`}>
      {children}
    </div>
  );
};

export const TeamCard = ({ image, name, role, className = '' }) => {
  return (
    <Card className={`team-card ${className}`}>
      <div className="team-img-wrapper">
        <img src={image || 'https://via.placeholder.com/300x400'} alt={name} />
      </div>
      <div className="team-info">
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
    </Card>
  );
};

export const ServiceCard = ({ icon, title, description, className = '' }) => {
  return (
    <Card className={`service-card ${className}`}>
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </Card>
  );
};

export const ProjectCard = ({ image, title, category, className = '' }) => {
  return (
    <Card className={`project-card ${className}`}>
      <div className="project-img">
        <img src={image || 'https://via.placeholder.com/600x400'} alt={title} />
        <div className="project-overlay">
          <span>View Project</span>
        </div>
      </div>
      <div className="project-info">
        <h3>{title}</h3>
        <p>{category}</p>
      </div>
    </Card>
  );
};

export const BlogPostCard = ({ image, title, date, summary, className = '' }) => {
  return (
    <Card className={`blog-post-card ${className}`}>
      <div className="blog-img">
        <img src={image || 'https://via.placeholder.com/600x400'} alt={title} />
      </div>
      <div className="blog-content">
        <span className="blog-date">{date}</span>
        <h3>{title}</h3>
        <p>{summary}</p>
        <Button variant="outline" className="read-more-btn">Read More</Button>
      </div>
    </Card>
  );
};
