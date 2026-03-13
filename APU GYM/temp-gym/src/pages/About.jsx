import { motion } from 'framer-motion';

function About() {
  const pageVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
    exit: { opacity: 0, y: -50 }
  };

  return (
    <motion.div
      className="page"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        width: '100vw',
        minHeight: '100vh',
        background: '#0a0a0a',
        padding: '4rem 2rem',
        margin: 0
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ 
        fontSize: '3.5rem', 
        marginBottom: '2rem',
        color: '#ffffff',
        textAlign: 'center',
        fontWeight: '900'
      }}>About APU GYM</h1>
      
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Our Story</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd' }}>
          APU GYM Management System was founded with a vision to revolutionize the way fitness centers 
          operate and serve their members. We understand that managing a gym involves complex operations - 
          from member registrations and trainer schedules to equipment maintenance and billing. Our platform 
          brings all these elements together in one seamless, user-friendly system.
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Our Mission</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd' }}>
          To empower fitness centers with cutting-edge technology that enhances operational efficiency, 
          improves member experience, and drives business growth. We believe that by simplifying gym 
          management, we enable owners and staff to focus on what truly matters - helping people achieve 
          their fitness goals.
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Our Vision</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd' }}>
          To become the leading gym management solution globally, recognized for innovation, reliability, 
          and exceptional customer support. We envision a future where every fitness center, regardless of 
          size, has access to professional-grade management tools that scale with their growth.
        </p>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Why Choose Us</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '1.5rem' }}>
          <div style={{ padding: '2rem', background: '#1f1f1f', borderRadius: '10px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>🎯 User-Centric Design</h3>
            <p style={{ color: '#ccc' }}>Intuitive interface designed for gym owners, trainers, and members with minimal learning curve.</p>
          </div>
          <div style={{ padding: '2rem', background: '#1f1f1f', borderRadius: '10px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>🚀 Advanced Technology</h3>
            <p style={{ color: '#ccc' }}>Built with modern tech stack ensuring speed, reliability, and scalability for your growing business.</p>
          </div>
          <div style={{ padding: '2rem', background: '#1f1f1f', borderRadius: '10px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>💪 Comprehensive Features</h3>
            <p style={{ color: '#ccc' }}>All-in-one solution covering membership, scheduling, billing, and analytics in one platform.</p>
          </div>
          <div style={{ padding: '2rem', background: '#1f1f1f', borderRadius: '10px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>🔒 Security First</h3>
            <p style={{ color: '#ccc' }}>Enterprise-grade security with encrypted data storage and secure payment processing.</p>
          </div>
          <div style={{ padding: '2rem', background: '#1f1f1f', borderRadius: '10px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>📊 Real-Time Analytics</h3>
            <p style={{ color: '#ccc' }}>Make data-driven decisions with comprehensive reports and insights about your gym performance.</p>
          </div>
          <div style={{ padding: '2rem', background: '#1f1f1f', borderRadius: '10px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c' }}>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>🤝 24/7 Support</h3>
            <p style={{ color: '#ccc' }}>Dedicated customer support team ready to help you succeed at any time of day or night.</p>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '3rem', textAlign: 'center', padding: '3rem', background: '#1f1f1f', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)' }}>
        <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Our Commitment</h2>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#ddd', maxWidth: '800px', margin: '0 auto' }}>
          We are committed to continuous innovation and improvement. Your feedback drives our development, 
          and we work tirelessly to ensure our platform meets and exceeds your expectations. Together, 
          we're building the future of fitness management.
        </p>
      </div>
      </div>
    </motion.div>
  );
}

export default About;
