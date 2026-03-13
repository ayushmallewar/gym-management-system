import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/Users.css';
// Using Unsplash URLs for testing - replace with local AI images later
const trainer1 = 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop';
const trainer2 = 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=400&h=400&fit=crop';
const trainer3 = 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop';
const trainer4 = 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop';
const trainer5 = 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop';
const trainer6 = 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=400&fit=crop';

function Users() {
  const trainers = [
    {
      id: 1,
      name: 'Marcus Steel',
      specialty: 'Strength Training',
      experience: '8 years',
      image: trainer1,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      specialty: 'HIIT & Cardio',
      experience: '6 years',
      image: trainer2,
      rating: 4.8
    },
    {
      id: 3,
      name: 'Alex Chen',
      specialty: 'Yoga & Flexibility',
      experience: '10 years',
      image: trainer3,
      rating: 4.9
    },
    {
      id: 4,
      name: 'David Miller',
      specialty: 'CrossFit',
      experience: '7 years',
      image: trainer4,
      rating: 4.7
    },
    {
      id: 5,
      name: 'Emma Wilson',
      specialty: 'Personal Training',
      experience: '5 years',
      image: trainer5,
      rating: 4.8
    },
    {
      id: 6,
      name: 'James Rodriguez',
      specialty: 'Boxing & MMA',
      experience: '9 years',
      image: trainer6,
      rating: 5.0
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="users-container">
      <motion.div
        className="users-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="users-title">Meet Our Trainers</h1>
        <p className="users-subtitle">
          Expert trainers ready to guide you on your fitness journey
        </p>
      </motion.div>

      <motion.div
        className="trainers-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {trainers.map((trainer) => (
          <motion.div
            key={trainer.id}
            variants={cardVariants}
            whileHover={{ y: -15, scale: 1.05, boxShadow: "0 20px 40px rgba(100, 108, 255, 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            <Link to={`/trainer/${trainer.id}`} className="trainer-card">
              <div className="card-image-wrapper">
                <motion.img
                  src={trainer.image}
                  alt={trainer.name}
                  className="trainer-image"
                  whileHover={{ scale: 1.12, filter: "brightness(1.1)" }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="rating-badge"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                >
                  <span>⭐ {trainer.rating}</span>
                </motion.div>
              </div>
              <div className="card-content">
                <h3 className="trainer-name">{trainer.name}</h3>
                <p className="trainer-specialty">{trainer.specialty}</p>
                <div className="trainer-info">
                  <span className="experience-badge">
                    {trainer.experience} experience
                  </span>
                </div>
                <motion.button
                  className="view-profile-btn"
                  whileHover={{ scale: 1.08, textShadow: "0 0 8px rgba(100, 108, 255, 0.8)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Profile
                </motion.button>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Users;
