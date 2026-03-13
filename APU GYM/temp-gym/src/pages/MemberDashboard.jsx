import { motion } from 'framer-motion';
import '../styles/MemberDashboard.css';

function MemberDashboard() {
  const memberStats = [
    { label: 'Membership Type', value: 'Premium', icon: '🏆', color: '#646cff' },
    { label: 'Days Remaining', value: '45', icon: '📅', color: '#00d4ff' },
    { label: 'Sessions Completed', value: '28', icon: '✓', color: '#00ff88' },
    { label: 'Goal Progress', value: '72%', icon: '📊', color: '#ffd700' }
  ];

  const membershipDetails = {
    type: 'Premium',
    startDate: 'Jan 1, 2026',
    expiryDate: 'Mar 20, 2026',
    price: '$99.99/month',
    features: ['Unlimited gym access', 'Personal trainer sessions (2x/week)', 'All classes included', 'Nutrition consultation']
  };

  const workoutPlans = [
    { id: 1, name: 'Upper Body Strength', trainer: 'Marcus Steel', status: 'In Progress', completed: 6, total: 12 },
    { id: 2, name: 'Fat Loss HIIT', trainer: 'Sarah Johnson', status: 'In Progress', completed: 4, total: 8 },
    { id: 3, name: 'Core & Flexibility', trainer: 'Alex Chen', status: 'Completed', completed: 8, total: 8 }
  ];

  const paymentHistory = [
    { id: 1, date: 'Jan 1, 2026', amount: '$99.99', status: 'Paid', method: 'Credit Card' },
    { id: 2, date: 'Dec 1, 2025', amount: '$99.99', status: 'Paid', method: 'Credit Card' },
    { id: 3, date: 'Nov 1, 2025', amount: '$99.99', status: 'Paid', method: 'Credit Card' },
    { id: 4, date: 'Oct 1, 2025', amount: '$99.99', status: 'Paid', method: 'Bank Transfer' }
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
    <div className="member-dashboard-container">
      <motion.div
        className="dashboard-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="dashboard-title">Member Dashboard</h1>
        <p className="dashboard-subtitle">Track your fitness journey</p>
      </motion.div>

      <motion.div
        className="stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {memberStats.map((stat, index) => (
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
        className="content-sections"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="section" variants={itemVariants}>
          <h2 className="section-title">Membership Details</h2>
          <motion.div
            className="membership-card"
            whileHover={{ scale: 1.02, boxShadow: "0 15px 40px rgba(100, 108, 255, 0.3)" }}
          >
            <div className="membership-header">
              <motion.span
                className="membership-badge"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {membershipDetails.type}
              </motion.span>
              <span className="membership-price">{membershipDetails.price}</span>
            </div>
            <div className="membership-info">
              <div className="info-row">
                <span className="label">Start Date</span>
                <span className="value">{membershipDetails.startDate}</span>
              </div>
              <div className="info-row">
                <span className="label">Expiry Date</span>
                <span className="value">{membershipDetails.expiryDate}</span>
              </div>
            </div>
            <div className="membership-features">
              <h4>Included Features</h4>
              <ul>
                {membershipDetails.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ x: 5, color: "#646cff" }}
                  >
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="section" variants={itemVariants}>
          <h2 className="section-title">Active Workout Plans</h2>
          <div className="plans-list">
            {workoutPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                className="plan-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 8, backgroundColor: "rgba(100, 108, 255, 0.1)" }}
              >
                <div className="plan-header">
                  <h4 className="plan-name">{plan.name}</h4>
                  <motion.span
                    className={`plan-status ${plan.status.toLowerCase().replace(' ', '-')}`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {plan.status}
                  </motion.span>
                </div>
                <p className="plan-trainer">Trainer: {plan.trainer}</p>
                <div className="plan-progress">
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(plan.completed / plan.total) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    ></motion.div>
                  </div>
                  <span className="progress-text">{plan.completed}/{plan.total} sessions</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div className="section" variants={itemVariants}>
          <h2 className="section-title">Payment History</h2>
          <div className="payment-table">
            <div className="table-header">
              <span>Date</span>
              <span>Amount</span>
              <span>Status</span>
              <span>Method</span>
            </div>
            {paymentHistory.map((payment, index) => (
              <motion.div
                key={payment.id}
                className="table-row"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ backgroundColor: "rgba(100, 108, 255, 0.1)", x: 4 }}
              >
                <span>{payment.date}</span>
                <motion.span whileHover={{ color: "#00ff88" }}>
                  {payment.amount}
                </motion.span>
                <motion.span
                  className="status-badge"
                  whileHover={{ scale: 1.1 }}
                >
                  {payment.status}
                </motion.span>
                <span>{payment.method}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default MemberDashboard;
