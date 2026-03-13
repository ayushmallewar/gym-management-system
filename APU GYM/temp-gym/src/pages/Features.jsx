import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Features() {
  const pageVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    },
    exit: { opacity: 0, x: -100 }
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
      }}>Powerful Features</h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#888', marginBottom: '4rem' }}>
        Everything you need to run a successful fitness center
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {/* Member Management */}
        <motion.div 
          style={{ 
            padding: '2.5rem', 
            background: '#1f1f1f', 
            borderRadius: '15px',
            border: '1px solid rgba(220, 20, 60, 0.3)',
            borderTop: '4px solid #dc143c'
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2rem', fontWeight: '700' }}>👥 Member Management</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd', marginBottom: '1rem' }}>
            Streamline your member operations with our comprehensive member management system.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Easy member registration and profile management</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Membership plans and subscription tracking</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Automated renewal reminders and notifications</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Member attendance tracking and check-in system</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Personal information and emergency contact management</li>
          </ul>
        </motion.div>

        {/* Trainer Management */}
        <motion.div 
          style={{ 
            padding: '2.5rem', 
            background: '#1f1f1f', 
            borderRadius: '15px',
            border: '1px solid rgba(220, 20, 60, 0.3)',
            borderTop: '4px solid #dc143c'
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2rem', fontWeight: '700' }}>🏋️ Trainer Management</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd', marginBottom: '1rem' }}>
            Empower your trainers with tools to manage their schedules and client relationships.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Trainer profile management with certifications and specialties</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Schedule management and availability settings</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Client assignment and session tracking</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Performance metrics and client progress tracking</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Commission and payment management</li>
          </ul>
        </motion.div>

        {/* Class Scheduling */}
        <motion.div 
          style={{ 
            padding: '2.5rem', 
            background: '#1f1f1f', 
            borderRadius: '15px',
            border: '1px solid rgba(220, 20, 60, 0.3)',
            borderTop: '4px solid #dc143c'
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2rem', fontWeight: '700' }}>📅 Class Scheduling</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd', marginBottom: '1rem' }}>
            Organize classes and training sessions with our intuitive scheduling system.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Create and manage group classes and personal training sessions</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Real-time class capacity and waitlist management</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Automated booking confirmations and reminders</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Recurring class schedules and templates</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Conflict detection and resource allocation</li>
          </ul>
        </motion.div>

        {/* Billing & Payments */}
        <motion.div 
          style={{ 
            padding: '2.5rem', 
            background: '#1f1f1f', 
            borderRadius: '15px',
            border: '1px solid rgba(220, 20, 60, 0.3)',
            borderTop: '4px solid #dc143c'
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2rem', fontWeight: '700' }}>💳 Billing & Payments</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd', marginBottom: '1rem' }}>
            Simplify financial operations with automated billing and payment processing.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Automated recurring billing for memberships</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Multiple payment method support (credit card, cash, bank transfer)</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Invoice generation and receipt management</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Payment tracking and overdue account management</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Financial reports and revenue analytics</li>
          </ul>
        </motion.div>

        {/* Analytics & Reports */}
        <motion.div 
          style={{ 
            padding: '2.5rem', 
            background: '#1f1f1f', 
            borderRadius: '15px',
            border: '1px solid rgba(220, 20, 60, 0.3)',
            borderTop: '4px solid #dc143c'
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2rem', fontWeight: '700' }}>📊 Analytics & Reports</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd', marginBottom: '1rem' }}>
            Make informed decisions with comprehensive analytics and reporting tools.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Real-time dashboard with key performance indicators</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Member attendance and retention analytics</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Revenue tracking and financial performance reports</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Trainer performance and utilization metrics</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Custom report generation and export capabilities</li>
          </ul>
        </motion.div>

        {/* Mobile Access */}
        <motion.div 
          style={{ 
            padding: '2.5rem', 
            background: '#1f1f1f', 
            borderRadius: '15px',
            border: '1px solid rgba(220, 20, 60, 0.3)',
            borderTop: '4px solid #dc143c'
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2rem', fontWeight: '700' }}>📱 Mobile Access</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd', marginBottom: '1rem' }}>
            Manage your gym on the go with our mobile-responsive platform.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ccc' }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Fully responsive design for all devices</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Member app for booking and class schedules</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Trainer app for managing clients and schedules</li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>✓ Push notifications for updates and reminders</li>
            <li style={{ padding: '0.5rem 0' }}>✓ Offline mode for essential features</li>
          </ul>
        </motion.div>
      </div>

      <div style={{ marginTop: '4rem', textAlign: 'center', padding: '3rem', background: '#1f1f1f', borderRadius: '15px', border: '1px solid rgba(220, 20, 60, 0.3)' }}>
        <h2 style={{ color: '#dc143c', marginBottom: '1rem', fontSize: '2.5rem', fontWeight: '700' }}>Ready to Transform Your Gym?</h2>
        <p style={{ fontSize: '1.2rem', color: '#ddd', marginBottom: '2rem' }}>
          Join hundreds of fitness centers already using APU GYM to streamline operations and delight members.
        </p>
        <Link to="/subscriptions" style={{ textDecoration: 'none' }}>
        <button style={{
          padding: '1rem 3rem',
          fontSize: '1.2rem',
          background: '#dc143c',
          border: 'none',
          borderRadius: '50px',
          color: 'white',
          cursor: 'pointer',
          fontWeight: 'bold',
          boxShadow: '0 10px 30px rgba(220, 20, 60, 0.3)'
        }}>
          Get Started Today
        </button>
        </Link>
      </div>
      </div>
    </motion.div>
  );
}

export default Features;
