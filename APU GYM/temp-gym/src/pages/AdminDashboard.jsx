import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/AdminDashboard.css';

function AdminDashboard() {
  const stats = [
    { label: 'Total Members', value: '245', icon: '👥', color: '#646cff' },
    { label: 'Active Trainers', value: '12', icon: '💪', color: '#00d4ff' },
    { label: 'Monthly Revenue', value: '$18,500', icon: '💰', color: '#00ff88' },
    { label: 'Pending Payments', value: '8', icon: '📋', color: '#ff6b6b' }
  ];

  const adminOptions = [
    {
      id: 1,
      title: 'Manage Members',
      description: 'View, edit, or remove members',
      icon: '👥',
      color: '#646cff',
      action: '#'
    },
    {
      id: 2,
      title: 'Manage Trainers',
      description: 'Handle trainer accounts and assignments',
      icon: '💪',
      color: '#00d4ff',
      action: '#'
    },
    {
      id: 3,
      title: 'View Payments',
      description: 'Track and manage all payments',
      icon: '💳',
      color: '#00ff88',
      action: '#'
    },
    {
      id: 4,
      title: 'Add Trainer',
      description: 'Register a new trainer',
      icon: '➕',
      color: '#ff6b6b',
      action: '/admin/add-trainer'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="admin-dashboard-container">
      <motion.div
        className="dashboard-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <p className="dashboard-subtitle">Manage your gym operations efficiently</p>
      </motion.div>

      <motion.div
        className="stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.05, boxShadow: "0 15px 40px rgba(100, 108, 255, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            style={{ '--color': stat.color }}
          >
            <motion.span
              className="stat-icon"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              {stat.icon}
            </motion.span>
            <span className="stat-label">{stat.label}</span>
            <motion.span
              className="stat-value"
              whileHover={{ scale: 1.1, color: stat.color }}
            >
              {stat.value}
            </motion.span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="admin-options-section"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="section-title">Quick Actions</h2>
        <div className="admin-options-grid">
          {adminOptions.map((option) => (
            <motion.div key={option.id} variants={itemVariants}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={option.action}
                  className="admin-option-card"
                  style={{ '--card-color': option.color }}
                >
                  <motion.span
                    className="option-icon"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {option.icon}
                  </motion.span>
                  <h3 className="option-title">{option.title}</h3>
                  <p className="option-description">{option.description}</p>
                  <motion.span
                    className="option-arrow"
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    →
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default AdminDashboard;
