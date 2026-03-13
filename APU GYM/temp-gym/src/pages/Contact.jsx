import { motion } from 'framer-motion';

function Contact() {
  const pageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
    exit: { opacity: 0, scale: 0.9 }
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
          marginBottom: '1rem',
          color: '#ffffff',
          textAlign: 'center',
          fontWeight: '900'
        }}>Get in Touch</h1>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#cccccc', marginBottom: '4rem' }}>
          We're here to help and answer any question you might have
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          {/* Contact Info Cards */}
          <motion.div
            style={{ padding: '2.5rem', background: '#1f1f1f', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c', textAlign: 'center' }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📞</div>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Phone</h3>
            <p style={{ color: '#ddd', fontSize: '1.1rem' }}>+1 (555) 123-4567</p>
            <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '0.5rem' }}>Mon-Fri 9am-6pm</p>
          </motion.div>

          <motion.div
            style={{ padding: '2.5rem', background: '#1f1f1f', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c', textAlign: 'center' }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📧</div>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Email</h3>
            <p style={{ color: '#ddd', fontSize: '1.1rem' }}>info@apugym.com</p>
            <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '0.5rem' }}>24/7 Support</p>
          </motion.div>

          <motion.div
            style={{ padding: '2.5rem', background: '#1f1f1f', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)', borderTop: '4px solid #dc143c', textAlign: 'center' }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📍</div>
            <h3 style={{ color: '#dc143c', marginBottom: '1rem', fontWeight: '700' }}>Location</h3>
            <p style={{ color: '#ddd', fontSize: '1.1rem' }}>123 Fitness Street</p>
            <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '0.5rem' }}>Kuala Lumpur, Malaysia</p>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div style={{ background: '#1f1f1f', padding: '3rem', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)', marginBottom: '3rem' }}>
          <h2 style={{ color: '#dc143c', marginBottom: '2rem', fontSize: '2rem', fontWeight: '700', textAlign: 'center' }}>Send Us a Message</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', color: '#ddd', marginBottom: '0.5rem', fontWeight: '600' }}>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    background: '#0a0a0a',
                    border: '1px solid rgba(220, 20, 60, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '1rem'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#ddd', marginBottom: '0.5rem', fontWeight: '600' }}>Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    background: '#0a0a0a',
                    border: '1px solid rgba(220, 20, 60, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '1rem'
                  }}
                />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', color: '#ddd', marginBottom: '0.5rem', fontWeight: '600' }}>Subject</label>
              <input
                type="text"
                placeholder="How can we help?"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  background: '#0a0a0a',
                  border: '1px solid rgba(220, 20, 60, 0.3)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#ddd', marginBottom: '0.5rem', fontWeight: '600' }}>Message</label>
              <textarea
                rows="6"
                placeholder="Tell us more about your inquiry..."
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  background: '#0a0a0a',
                  border: '1px solid rgba(220, 20, 60, 0.3)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '1rem',
                  resize: 'vertical'
                }}
              />
            </div>
            <motion.button
              type="submit"
              style={{
                padding: '1rem 2rem',
                background: '#dc143c',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(220, 20, 60, 0.3)'
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(220, 20, 60, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </div>

        {/* Social Media & Support */}
        <div style={{ background: '#1f1f1f', padding: '3rem', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)', textAlign: 'center' }}>
          <h2 style={{ color: '#dc143c', marginBottom: '1.5rem', fontSize: '2rem', fontWeight: '700' }}>Connect With Us</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <motion.div
              style={{ fontSize: '2.5rem', cursor: 'pointer' }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >📘</motion.div>
            <motion.div
              style={{ fontSize: '2.5rem', cursor: 'pointer' }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >🐦</motion.div>
            <motion.div
              style={{ fontSize: '2.5rem', cursor: 'pointer' }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >📷</motion.div>
            <motion.div
              style={{ fontSize: '2.5rem', cursor: 'pointer' }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >💼</motion.div>
          </div>
          <p style={{ color: '#ddd', fontSize: '1.1rem' }}>
            Follow us on social media for updates, tips, and fitness inspiration!
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;
