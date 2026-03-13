import { motion } from 'framer-motion';
import '../styles/TrainerDashboard.css';

function TrainerDashboard() {
  const trainerStats = [
    { label: 'Assigned Members', value: '18', icon: '👥', color: '#646cff' },
    { label: 'Sessions This Week', value: '12', icon: '📅', color: '#00d4ff' },
    { label: 'Attendance Rate', value: '94%', icon: '✓', color: '#00ff88' },
    { label: 'Avg Rating', value: '4.8⭐', icon: '⭐', color: '#ffd700' }
  ];

  const assignedMembers = [
    { id: 1, name: 'John Doe', specialty: 'Strength Training', status: 'Active', progress: '85%' },
    { id: 2, name: 'Sarah Smith', specialty: 'HIIT & Cardio', status: 'Active', progress: '92%' },
    { id: 3, name: 'Mike Johnson', specialty: 'Weight Loss', status: 'In Progress', progress: '78%' },
    { id: 4, name: 'Emma Davis', specialty: 'Muscle Gain', status: 'Active', progress: '88%' },
    { id: 5, name: 'Alex Wilson', specialty: 'Fitness', status: 'Active', progress: '81%' }
  ];

  const workoutPlans = [
    { id: 1, name: 'Push Day', exercises: 8, duration: '60 min', difficulty: 'Hard' },
    { id: 2, name: 'Pull Day', exercises: 7, duration: '55 min', difficulty: 'Hard' },
    { id: 3, name: 'Leg Day', exercises: 9, duration: '75 min', difficulty: 'Very Hard' },
    { id: 4, name: 'HIIT Circuit', exercises: 12, duration: '45 min', difficulty: 'Hard' }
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
    <div className="trainer-dashboard-container">
      <motion.div
        className="dashboard-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="dashboard-title">Trainer Dashboard</h1>
        <p className="dashboard-subtitle">Manage your training sessions and clients</p>
      </motion.div>

      <motion.div
        className="stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {trainerStats.map((stat, index) => (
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
          <h2 className="section-title">Assigned Members</h2>
          <div className="members-list">
            {assignedMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="member-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 8, backgroundColor: "rgba(100, 108, 255, 0.1)" }}
              >
                <div className="member-info">
                  <h4 className="member-name">{member.name}</h4>
                  <p className="member-specialty">{member.specialty}</p>
                </div>
                <div className="member-meta">
                  <motion.span
                    className={`status ${member.status.toLowerCase().replace(' ', '-')}`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {member.status}
                  </motion.span>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: member.progress }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    ></motion.div>
                    <span className="progress-text">{member.progress}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div className="section" variants={itemVariants}>
          <h2 className="section-title">Workout Plans</h2>
          <div className="plans-grid">
            {workoutPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                className="plan-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.05, boxShadow: "0 15px 35px rgba(100, 108, 255, 0.3)" }}
                whileTap={{ scale: 0.98 }}
              >
                <h4 className="plan-name">{plan.name}</h4>
                <div className="plan-details">
                  <motion.span className="plan-detail" whileHover={{ color: "#646cff" }}>
                    {plan.exercises} exercises
                  </motion.span>
                  <motion.span className="plan-detail" whileHover={{ color: "#646cff" }}>
                    {plan.duration}
                  </motion.span>
                  <motion.span
                    className={`difficulty ${plan.difficulty.toLowerCase().replace(' ', '-')}`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {plan.difficulty}
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default TrainerDashboard;
