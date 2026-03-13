import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import '../styles/TrainerDetail.css';
// Using Unsplash URLs for testing - replace with local AI images later
const trainer1 = 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop';
const trainer2 = 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=400&h=400&fit=crop';
const trainer3 = 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop';
const trainer4 = 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop';
const trainer5 = 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop';
const trainer6 = 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=400&fit=crop';

function TrainerDetail() {
  const { id } = useParams();

  // Trainer data - in a real app, this would come from an API or database
  const trainersData = {
    1: {
      name: 'Marcus Steel',
      specialty: 'Strength Training',
      experience: '8 years',
      image: trainer1,
      rating: 4.9,
      bio: 'Marcus is a certified strength and conditioning coach with over 8 years of experience. He specializes in powerlifting, bodybuilding, and functional strength training. His approach combines scientific principles with practical application to help clients achieve their strength goals.',
      certifications: ['NSCA-CSCS', 'USA Powerlifting Level 2', 'Precision Nutrition Level 1'],
      achievements: ['Coached 50+ athletes to competition wins', 'Published in Strength & Conditioning Journal', 'Former competitive powerlifter']
    },
    2: {
      name: 'Sarah Johnson',
      specialty: 'HIIT & Cardio',
      experience: '6 years',
      image: trainer2,
      rating: 4.8,
      bio: 'Sarah brings high energy and motivation to every training session. Specializing in High-Intensity Interval Training (HIIT) and cardiovascular conditioning, she helps clients achieve maximum results in minimum time. Her dynamic workout programs are designed for fat loss and athletic performance.',
      certifications: ['ACE Certified Personal Trainer', 'HIIT Specialist', 'Group Fitness Instructor'],
      achievements: ['Trained 200+ clients', 'Marathon runner (3:45 PR)', 'Featured in Fitness Magazine']
    },
    3: {
      name: 'Alex Chen',
      specialty: 'Yoga & Flexibility',
      experience: '10 years',
      image: trainer3,
      rating: 4.9,
      bio: 'Alex is a master yoga instructor with a decade of experience in teaching various yoga styles. Combining traditional yoga philosophy with modern movement science, Alex helps students improve flexibility, balance, and mental clarity. His classes cater to all levels from beginners to advanced practitioners.',
      certifications: ['RYT-500 Yoga Alliance', 'Yin Yoga Certified', 'Meditation Teacher Training'],
      achievements: ['Taught over 5000 classes', 'Yoga retreat leader', 'Mindfulness workshop facilitator']
    },
    4: {
      name: 'David Miller',
      specialty: 'CrossFit',
      experience: '7 years',
      image: trainer4,
      rating: 4.7,
      bio: 'David is a CrossFit Level 3 trainer who thrives on pushing boundaries and helping athletes reach new heights. His programming focuses on functional movements performed at high intensity, building strength, speed, and endurance. Perfect for those looking for challenging, varied workouts.',
      certifications: ['CrossFit Level 3 Trainer', 'Olympic Weightlifting Coach', 'Gymnastics Certification'],
      achievements: ['Regional CrossFit competitor', 'Coached team to CrossFit Games', 'Box owner and head coach']
    },
    5: {
      name: 'Emma Wilson',
      specialty: 'Personal Training',
      experience: '5 years',
      image: trainer5,
      rating: 4.8,
      bio: 'Emma takes a holistic approach to fitness, focusing on sustainable lifestyle changes rather than quick fixes. With expertise in exercise science and nutrition, she creates personalized programs that fit your unique goals and lifestyle. Her supportive coaching style helps clients build confidence and lasting habits.',
      certifications: ['NASM-CPT', 'Behavioral Change Specialist', 'Sports Nutrition Certified'],
      achievements: ['100+ client transformations', 'Corporate wellness program designer', 'Fitness podcast host']
    },
    6: {
      name: 'James Rodriguez',
      specialty: 'Boxing & MMA',
      experience: '9 years',
      image: trainer6,
      rating: 5.0,
      bio: 'James brings real fight experience to every training session. As a former professional boxer and MMA competitor, he teaches proper striking technique, defensive skills, and conditioning. Whether you want to compete or just get in the best shape of your life, James will push you to your limits.',
      certifications: ['USA Boxing Coach', 'Krav Maga Instructor', 'Muay Thai Certified'],
      achievements: ['Professional boxing record: 15-2', 'Trained 10+ professional fighters', 'Self-defense seminar instructor']
    }
  };

  const trainer = trainersData[id];

  if (!trainer) {
    return (
      <div className="trainer-detail-container">
        <div className="not-found">
          <h1>Trainer Not Found</h1>
          <Link to="/users" className="back-button">Back to Trainers</Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="trainer-detail-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/users" className="back-button">
        ← Back to Trainers
      </Link>

      <div className="detail-content">
        <motion.div
          className="detail-image-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="detail-image-wrapper">
            <motion.img
              src={trainer.image}
              alt={trainer.name}
              className="detail-image"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="rating-badge-large"
              whileHover={{ scale: 1.2, rotate: 10 }}
            >
              <span>⭐ {trainer.rating}</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="detail-info-section"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h1 className="detail-name">{trainer.name}</h1>
          <p className="detail-specialty">{trainer.specialty}</p>
          <div className="detail-experience">
            <span className="experience-tag">{trainer.experience} experience</span>
          </div>

          <div className="detail-bio">
            <h2>About</h2>
            <p>{trainer.bio}</p>
          </div>

          <div className="detail-certifications">
            <h2>Certifications</h2>
            <ul>
              {trainer.certifications.map((cert, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 5, color: "#646cff" }}
                >
                  {cert}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="detail-achievements">
            <h2>Achievements</h2>
            <ul>
              {trainer.achievements.map((achievement, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 5, color: "#646cff" }}
                >
                  {achievement}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.button
            className="book-session-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.08, textShadow: "0 0 12px rgba(100, 108, 255, 0.8)" }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Session
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default TrainerDetail;
