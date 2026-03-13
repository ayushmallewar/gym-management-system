import { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/Subscriptions.css';

function Subscriptions() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      id: 'silver',
      name: 'Silver',
      icon: '🥈',
      monthlyPrice: 29,
      yearlyPrice: 290,
      color: '#C0C0C0',
      features: [
        'Access to gym facilities',
        'Basic equipment usage',
        'Locker room access',
        'Free WiFi',
        '5 group classes per month',
        'Mobile app access',
        'Progress tracking'
      ]
    },
    {
      id: 'gold',
      name: 'Gold',
      icon: '🥇',
      monthlyPrice: 59,
      yearlyPrice: 590,
      color: '#FFD700',
      popular: true,
      features: [
        'All Silver features',
        'Unlimited group classes',
        '2 personal training sessions/month',
        'Nutrition consultation',
        'Access to premium equipment',
        'Sauna & steam room',
        'Guest pass (2/month)',
        'Priority booking'
      ]
    },
    {
      id: 'platinum',
      name: 'Platinum',
      icon: '💎',
      monthlyPrice: 99,
      yearlyPrice: 990,
      color: '#E5E4E2',
      features: [
        'All Gold features',
        'Unlimited personal training',
        'Custom meal plans',
        'Body composition analysis',
        '24/7 gym access',
        'Private locker',
        'Unlimited guest passes',
        'Spa access',
        'Priority support',
        'Free merchandise'
      ]
    }
  ];

  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.div
      className="subscriptions-container"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="subscriptions-content">
        {/* Header */}
        <motion.div className="subscriptions-header">
          <h1 className="subscriptions-title">Choose Your Plan</h1>
          <p className="subscriptions-subtitle">
            Select the perfect membership plan that fits your fitness goals and budget
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div 
          className="billing-toggle"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <button
            className={`billing-option ${billingPeriod === 'monthly' ? 'active' : ''}`}
            onClick={() => setBillingPeriod('monthly')}
          >
            Monthly
          </button>
          <button
            className={`billing-option ${billingPeriod === 'yearly' ? 'active' : ''}`}
            onClick={() => setBillingPeriod('yearly')}
          >
            Yearly
            <span className="save-badge">Save 17%</span>
          </button>
        </motion.div>

        {/* Plans Grid */}
        <motion.div
          className="plans-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              className={`plan-card ${plan.popular ? 'popular' : ''}`}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {plan.popular && (
                <div className="popular-badge">
                  <span>⭐ MOST POPULAR</span>
                </div>
              )}

              <div className="plan-icon">{plan.icon}</div>
              <h3 className="plan-name">{plan.name}</h3>

              <div className="plan-price">
                <span className="currency">$</span>
                <span className="amount">
                  {billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span className="period">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
              </div>

              {billingPeriod === 'yearly' && (
                <p className="savings-text">
                  ${(plan.monthlyPrice * 12 - plan.yearlyPrice).toFixed(0)} saved annually
                </p>
              )}

              <ul className="features-list">
                {plan.features.map((feature, index) => (
                  <li key={index} className="feature-item">
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                className="select-plan-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="additional-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon">🔒</div>
              <h4>Secure Payment</h4>
              <p>All transactions are encrypted and secure</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🔄</div>
              <h4>No Commitment</h4>
              <p>Cancel or change your plan anytime</p>
            </div>
            <div className="info-card">
              <div className="info-icon">💯</div>
              <h4>Money Back</h4>
              <p>30-day money-back guarantee</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🎁</div>
              <h4>Free Trial</h4>
              <p>7-day free trial for all new members</p>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="faq-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I switch plans later?</h4>
              <p>Yes! You can upgrade or downgrade your plan at any time. Changes will take effect in your next billing cycle.</p>
            </div>
            <div className="faq-item">
              <h4>Is there a cancellation fee?</h4>
              <p>No cancellation fees. You can cancel your membership anytime with no questions asked.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer student discounts?</h4>
              <p>Yes! Students get 20% off any plan with a valid student ID.</p>
            </div>
            <div className="faq-item">
              <h4>What payment methods do you accept?</h4>
              <p>We accept all major credit cards, debit cards, PayPal, and bank transfers.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Subscriptions;
