import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('member');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const roles = [
    { id: 'admin', name: 'Admin', icon: '⚙️' },
    { id: 'trainer', name: 'Trainer', icon: '💪' },
    { id: 'member', name: 'Member', icon: '🏋️' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const result = await login(username, password);
      if (result.success) {
        // Navigate based on user role
        const userRole = result.user?.role || 'member';
        navigate(userRole === 'admin' ? '/admin' : userRole === 'trainer' ? '/trainer' : '/member');
      } else {
        setError(result.error);
      }
    } else {
      // Register logic
      try {
        const response = await fetch('http://localhost:8000/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            email,
            password,
            role,
          }),
        });

        if (response.ok) {
          setError('Registration successful! Please login.');
          setIsLogin(true);
        } else {
          const errorData = await response.json();
          setError(errorData.detail || 'Registration failed');
        }
      } catch (error) {
        setError('Network error. Please try again.');
      }
    }
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="login-container">
      <motion.div
        className="login-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="login-header"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="login-title neon-text">
            {isLogin ? 'Welcome Back' : 'Join Our Gym'}
          </h1>
          <p className="login-subtitle">
            {isLogin ? 'Sign in to your account' : 'Create your account'}
          </p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <motion.div
            className="login-form"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="form-group">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
              />
            </motion.div>

            {!isLogin && (
              <motion.div variants={itemVariants} className="form-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </motion.div>
            )}

            <motion.div variants={itemVariants} className="form-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                required
              />
            </motion.div>

            {!isLogin && (
              <motion.div variants={itemVariants} className="form-group">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="form-input"
                  required
                >
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.icon} {r.name}
                    </option>
                  ))}
                </select>
              </motion.div>
            )}

            {error && (
              <motion.div
                variants={itemVariants}
                className="error-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {error}
              </motion.div>
            )}

            <motion.div
              className="login-actions"
              variants={itemVariants}
            >
              <motion.button
                type="submit"
                className="login-button neon-button"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="button-text">
                  {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Sign Up')}
                </span>
                <span className="button-glow"></span>
              </motion.button>
            </motion.div>
          </motion.div>
        </form>

        <motion.div
          className="toggle-auth"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="toggle-button"
          >
            {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Login;
