import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const trainerImages = [
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop',
  'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&h=500&fit=crop',
];

function Home() {
  const features = [
    {
      icon: '💪',
      title: 'Expert Trainers',
      description: 'Certified professionals ready to guide your fitness journey'
    },
    {
      icon: '📊',
      title: 'Smart Tracking',
      description: 'Monitor progress with AI-powered analytics and insights'
    },
    {
      icon: '⏱️',
      title: '24/7 Access',
      description: 'State-of-the-art facilities open around the clock'
    },
    {
      icon: '🎯',
      title: 'Custom Programs',
      description: 'Personalized workout plans tailored to your goals'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section - Navbar is now in App Layout */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Transform Your Body, Transform Your Life
          </motion.h1>
          
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Premium Gym Management with AI-Powered Fitness Solutions
          </motion.p>

          <Link to="/subscriptions" style={{ textDecoration: 'none' }}>
          <motion.button
            className="cta-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
          </motion.button>
          </Link>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="features-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-container">
          <h2 className="section-title">Why Choose APU GYM</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Trainers Section */}
      <motion.section
        className="trainers-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="section-container">
          <h2 className="section-title">Meet Our Expert Trainers</h2>
          <div className="trainers-grid">
            {trainerImages.map((image, index) => (
              <motion.div
                key={index}
                className="trainer-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <img src={image} alt={`Trainer ${index + 1}`} />
                <div className="trainer-info">
                  <h3>Expert Trainer {index + 1}</h3>
                  <p>Certified Professional</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="cta-content">
          <h2>Ready to Start Your Fitness Journey?</h2>
          <p>Join hundreds of members achieving their fitness goals</p>
          <motion.button
            className="cta-button cta-button-light"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Now
          </motion.button>
        </div>
      </motion.section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-container">
          {/* Brand Section */}
          <div className="footer-section footer-brand">
            <h3>💪 APU FITNESS </h3>
            <p className="tagline">Never Give Up</p>
            <p className="footer-description">Transform your body and mind with our premium gym management system and AI-powered fitness solutions.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-section footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/subscriptions">Subscriptions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section footer-contact">
            <h4>Contact Info</h4>
            <ul>
              <li>📧 info@apufitness.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Fitness Ave, Gym City, GC 123</li>
              <li>🕐 Open 24/7</li>
            </ul>
          </div>

          {/* Social Icons */}
          <div className="footer-section footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" className="social-icon" title="Facebook">f</a>
              <a href="#" className="social-icon" title="Twitter">𝕏</a>
              <a href="#" className="social-icon" title="Instagram">📷</a>
              <a href="#" className="social-icon" title="LinkedIn">in</a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-bottom">
          <p>&copy; 2026 APU FITNESS. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
