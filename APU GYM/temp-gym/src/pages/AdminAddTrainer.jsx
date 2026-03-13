import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/AdminAddTrainer.css';

function AdminAddTrainer() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    experience: '',
    image: null,
    imagePreview: null
  });

  const [isLoading, setIsLoading] = useState(false);

  const specializations = [
    'Strength Training',
    'HIIT & Cardio',
    'Yoga & Flexibility',
    'CrossFit',
    'Personal Training',
    'Boxing & MMA',
    'Weight Loss',
    'Muscle Gain'
  ];

  const experienceLevels = [
    '1-2 years',
    '3-5 years',
    '6-8 years',
    '9-10 years',
    '10+ years'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: file,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.specialization || !formData.experience) {
      alert('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert('Trainer added successfully!');
      // Reset form
      setFormData({
        name: '',
        specialization: '',
        experience: '',
        image: null,
        imagePreview: null
      });
      // Redirect to admin dashboard
      navigate('/admin');
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="add-trainer-container">
      <Link to="/admin" className="back-button">
        ← Back to Admin
      </Link>

      <motion.div
        className="add-trainer-form-wrapper"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="form-header"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="form-title neon-text">Add New Trainer</h1>
          <p className="form-subtitle">Register a new trainer to your gym</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="trainer-form">
          <motion.div
            className="form-group"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <label htmlFor="name" className="form-label">
              Trainer Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter trainer's full name"
              className="form-input"
              required
            />
          </motion.div>

          <motion.div
            className="form-row"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="form-group">
              <label htmlFor="specialization" className="form-label">
                Specialization *
              </label>
              <select
                id="specialization"
                name="specialization"
                value={formData.specialization}
                onChange={handleInputChange}
                className="form-input form-select"
                required
              >
                <option value="">Select specialization</option>
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="experience" className="form-label">
                Experience *
              </label>
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                className="form-input form-select"
                required
              >
                <option value="">Select experience</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          <motion.div
            className="form-group"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <label htmlFor="image" className="form-label">
              Trainer Image
            </label>
            <div className="image-upload-wrapper">
              <input
                type="file"
                id="image"
                name="image"
                onChange={handleImageUpload}
                accept="image/*"
                className="form-file-input"
              />
              <label htmlFor="image" className="file-upload-label">
                <span className="upload-icon">📸</span>
                <span className="upload-text">
                  {formData.imagePreview ? 'Change Image' : 'Click to upload image'}
                </span>
              </label>
            </div>

            {formData.imagePreview && (
              <div className="image-preview-wrapper">
                <img
                  src={formData.imagePreview}
                  alt="Trainer preview"
                  className="image-preview"
                />
                <button
                  type="button"
                  onClick={() =>
                    setFormData(prev => ({
                      ...prev,
                      image: null,
                      imagePreview: null
                    }))
                  }
                  className="remove-image-btn"
                >
                  ✕
                </button>
              </div>
            )}
          </motion.div>

          <motion.div
            className="form-actions"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <button
              type="submit"
              className="submit-button neon-button"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading-spinner">Adding...</span>
              ) : (
                <>
                  <span className="button-text">Add Trainer</span>
                  <span className="button-glow"></span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="cancel-button"
            >
              Cancel
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}

export default AdminAddTrainer;
