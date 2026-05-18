import React, { useState } from 'react';
import './Home.css';

const Home = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  const faqs = [
    { question: "What sizes of compact models do you offer?", answer: "We offer a variety of sizes depending on your specific logistics needs." },
    { question: "Can you help with installation?", answer: "Yes, our team provides full installation support." },
    { question: "Do you offer international shipping?", answer: "Currently, our focus is within the UK, but we have international partners." }
  ];

  return (
    <div className="home-container">
      {/* Navigation */}
      <nav className="home-nav">
        <div className="logo">
          <span className="logo-e">E</span>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#industries">Industries</a></li>
        </ul>
        <button className="quote-btn">Contact us</button>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <h1 className="hero-title">Need Heavy Equipment Delivered & Installed?</h1>
        <div className="hero-card-container">
          <div className="hero-dark-card">
            <img src="/images/truck.png.jpg" alt="Heavy Equipment Truck" className="hero-truck" />
            <div className="hero-card-grid">
              <div className="hero-card-left">
                <img src="/images/Rectangle 4.jpg" alt="Logistics" className="hero-inner-img top-img" />
                <div className="hero-inner-bottom">

                  <img src="/images/Rectangle 5.jpg" alt="Logistics 3" className="hero-inner-img bottom-img" />
                </div>
              </div>
              <div className="hero-card-right">
                <h2 className="hero-card-title">Your Trusted UK Partner in Logistics Excellence.</h2>
                <p className="hero-card-desc">Emerald Logistics is your dedicated UK partner for mounted forklift deliveries, pallet transport, and full-site logistics. From single-store installs to large-scale national supermarket rollouts, we deliver with precision, speed, and reliability, ensuring your goods arrive safely and on time. With a focus on flexibility and professionalism, we adapt to your needs and provide seamless logistics support across every stage of your project.</p>
                <button className="quote-btn">Get a Quote</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h2>Smart Logistics for Complex Needs.</h2>
          <p>We provide smart, tailored logistics for oversized and heavy equipment. Our dedicated fleet ensures safe and reliable delivery tailored to your specific requirements.</p>
        </div>
        <div className="services-grid four-cols">
          {[
            { title: "Supermarket Delivery Experts", img: "/images/Rectangle 7.jpg" },
            { title: "Leicestershire Storage Hub", img: "/images/Rectangle 8.jpg" },
            { title: "Mounted Forklifts", img: "/images/Rectangle 4.jpg" },
            { title: "Moffat Deliveries", img: "/images/Rectangle 5.jpg" }
          ].map((item, index) => (
            <div className="complex-card" key={index}>
              <img src={item.img} alt={item.title} />
              <div className="complex-card-content">
                <h3>{item.title}</h3>
                <a href="#explore">Explore Now →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>At Emerald Logistics, our mission is to deliver excellence in every movement we make. From heavy haulage and specialized lifting to complex retail store installations, we are dedicated to providing safe, efficient, and reliable logistics solutions. Our experienced team utilizes state-of-the-art equipment to ensure your cargo reaches its destination securely and on time, every time.</p>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-card">
          <div className="contact-content">
            <h2>Storage and Logistics</h2>
            <p className="contact-desc">Emerald logistics operate a dedicated warehouse in Leicester, ensuring your goods are safe and accessible. We offer scalable storage solutions...</p>

            <div className="why-store-box">
              <h3>Why Store with Emerald?</h3>
              <ul className="store-benefits">
                <li>Ideal for retail roll-out & equipment holding</li>
                <li>Experienced handling for retail equipment & store fixtures</li>
                <li>HGV parking facility / flexible full & part load services</li>
              </ul>
              <div className="store-features">
                <div className="feature-item">
                  <span className="icon">📍</span> Location
                </div>
                <div className="feature-item">
                  <span className="icon">💰</span> Pricing Model
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form-container">
            <form className="contact-form">
              <div className="form-row">
                <input type="text" placeholder="First Name*" />
                <input type="text" placeholder="Last Name*" />
              </div>
              <div className="form-row">
                <input type="text" placeholder="Company Name*" />
                <input type="text" placeholder="Phone Number*" />
              </div>
              <div className="form-row">
                <input type="email" placeholder="Email Address*" />
              </div>
              <textarea placeholder="Tell us about your logistics needs..." rows="4"></textarea>
              <button type="submit" className="submit-btn" onClick={(e) => e.preventDefault()}>Request a Quote</button>
            </form>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section">
        <div className="blog-header">
          <h2>Your guide to smarter logistics<br />and smoother store launches.</h2>
          <button className="quote-btn explore-btn">Explore All →</button>
        </div>
        <div className="blog-grid">
          {[
            { title: "The Power of Mounted Forklift Delivery", img: "/images/Rectangle 7.jpg" },
            { title: "How Logistics Minimize Store Refit Downtime", img: "/images/Rectangle 8.jpg" },
            { title: "Checklist for Retail Equipment Installation", img: "/images/Rectangle 4.jpg" }
          ].map((item, index) => (
            <div className="blog-card" key={index}>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>FAQs</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <div className="faq-question" onClick={() => toggleFaq(index)}>
                <h3>{faq.question}</h3>
                <span className="faq-toggle">{faqOpen === index ? '-' : '+'}</span>
              </div>
              {faqOpen === index && <div className="faq-answer"><p>{faq.answer}</p></div>}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo"><span className="logo-e">E</span> Emerald Logistics</div>
            <p>Your trusted UK logistics partner.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Emerald Logistics. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;