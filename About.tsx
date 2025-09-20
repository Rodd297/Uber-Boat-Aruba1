import React from 'react';
import { Anchor, Shield, Star, Users, MapPin, Clock } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">About Uber Boat Aruba</h1>
            <p className="hero-subtitle">
              Connecting you to Aruba's most beautiful waters with safe, reliable, and unforgettable boat experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title">Our Mission</h2>
              <p className="mission-description">
                Founded by Roddery Croes, Uber Boat Aruba believes that everyone should have access to the stunning beauty of Aruba's coastline. 
                Our mission is to provide safe, convenient, and memorable boat experiences that showcase the natural wonders 
                of our island paradise.
              </p>
              <p className="mission-description">
                We connect local boat captains with visitors and residents, creating opportunities for authentic experiences 
                while supporting our local maritime community. Every ride is an adventure, every captain is a local expert, 
                and every journey is designed to create lasting memories under Roddery's experienced leadership.
              </p>
            </div>
            <div className="mission-image">
              <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=400&fit=crop" alt="Aruba coastline" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">
                <Users size={32} />
              </div>
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <Anchor size={32} />
              </div>
              <div className="stat-number">50+</div>
              <div className="stat-label">Boat Captains</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <MapPin size={32} />
              </div>
              <div className="stat-number">25+</div>
              <div className="stat-label">Destinations</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <Star size={32} />
              </div>
              <div className="stat-number">4.8/5</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🛡️</div>
              <h3>Safety First</h3>
              <p>
                All our boats are regularly inspected and equipped with the latest safety equipment. 
                Our captains are certified professionals with extensive local knowledge.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌊</div>
              <h3>Environmental Responsibility</h3>
              <p>
                We're committed to protecting Aruba's marine environment through sustainable practices 
                and eco-friendly operations that preserve our beautiful waters.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Local Community</h3>
              <p>
                We support local boat captains and maritime businesses, ensuring that tourism 
                benefits our community while providing authentic experiences.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">⭐</div>
              <h3>Excellence</h3>
              <p>
                We strive for excellence in every aspect of our service, from boat quality to 
                customer experience, ensuring memorable adventures for all our guests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" alt="Roddery Croes" />
              </div>
              <h3 className="member-name">Roddery Croes</h3>
              <p className="member-role">Founder & Lead Captain</p>
              <p className="member-bio">
                With over 15 years of experience navigating Aruba's waters, Roddery founded Uber Boat 
                to share his passion for the island's marine beauty with visitors from around the world. 
                As a native Aruban, he knows every hidden cove and fishing spot on the island.
              </p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" alt="Errol Farro" />
              </div>
              <h3 className="member-name">Errol Farro</h3>
              <p className="member-role">Operations Manager</p>
              <p className="member-bio">
                Errol ensures every booking runs smoothly and that our customers have the best possible 
                experience exploring Aruba's coastline. With his attention to detail and customer service expertise, 
                he keeps our operations running seamlessly.
              </p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" alt="Neil Farro" />
              </div>
              <h3 className="member-name">Neil Farro</h3>
              <p className="member-role">Safety Coordinator</p>
              <p className="member-bio">
                Neil oversees all safety protocols and ensures our fleet meets the highest standards 
                for maritime safety and environmental protection. With his extensive background in marine safety, 
                he keeps our operations secure and compliant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2 className="section-title">Get in Touch</h2>
              <p className="contact-description">
                Have questions about our services or want to book a custom experience? 
                We'd love to hear from you!
              </p>
              <div className="contact-details">
                <div className="contact-item">
                  <Clock className="contact-icon" />
                  <div>
                    <strong>Operating Hours</strong>
                    <p>Daily: 6:00 AM - 8:00 PM</p>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <strong>Main Office</strong>
                    <p>Paradera, Aruba</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Users className="contact-icon" />
                  <div>
                    <strong>Customer Support</strong>
                    <p>Available 24/7 via app</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" className="form-input" />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" className="form-input" />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" className="form-textarea" rows={4}></textarea>
                </div>
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
