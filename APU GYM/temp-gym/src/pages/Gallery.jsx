import { motion } from 'framer-motion';
import '../styles/Gallery.css';

function Gallery() {
  const gymImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
      title: 'Strength Training'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
      title: 'Cardio Zone'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800',
      title: 'Fitness Training'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800',
      title: 'Weight Room'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
      title: 'Group Classes'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1623874228601-f4193c7b1818?w=800',
      title: 'Modern Equipment'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800',
      title: 'Personal Training'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1578762560042-46ad127c95ea?w=800',
      title: 'Functional Training'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800',
      title: 'Boxing Area'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="gallery-container">
      <motion.div
        className="gallery-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="gallery-title">Our Gym Gallery</h1>
        <p className="gallery-subtitle">
          Explore our state-of-the-art facilities and modern equipment
        </p>
      </motion.div>

      <motion.div
        className="gallery-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {gymImages.map((image) => (
          <motion.div
            key={image.id}
            className="gallery-item"
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="image-wrapper">
              <motion.img
                src={image.url}
                alt={image.title}
                className="gallery-image"
                whileHover={{ scale: 1.15, filter: "brightness(1.2)" }}
                transition={{ duration: 0.4 }}
              />
              <motion.div
                className="image-overlay"
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                whileHover={{ opacity: 1, backdropFilter: "blur(4px)" }}
                transition={{ duration: 0.3 }}
              >
                <motion.h3
                  className="image-title"
                  initial={{ y: 10, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {image.title}
                </motion.h3>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Gallery;
