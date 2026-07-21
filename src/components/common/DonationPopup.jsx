import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHeart, 
  FaTimes, 
  FaEnvelope, 
  FaWhatsapp, 
  FaPhone, 
  FaLinkedin,
  FaCheckCircle,
  FaHandsHelping
} from 'react-icons/fa';

const DonationPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem('donationPopupSeen');
    if (!hasSeen) {
      const timer = setTimeout(() => setIsOpen(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('donationPopupSeen', 'true');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setIsOpen(false);
      localStorage.setItem('donationPopupSeen', 'true');
    }, 1500);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={handleOverlayClick}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-500"
              aria-label="Close popup"
            >
              <FaTimes className="text-lg" />
            </button>

            <div className="p-6">
              {isSubscribed ? (
                <div className="text-center py-6">
                  <div className="flex justify-center mb-3">
                    <FaCheckCircle className="text-5xl text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    Thank You
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    You're now subscribed to our updates!
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-5">
                    <div className="inline-block p-3 bg-pink-100 dark:bg-pink-900/30 rounded-full mb-2">
                      <FaHeart className="text-2xl text-pink-500" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                      Support Us
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      Your support keeps this platform running
                    </p>
                    <div className="bg-pink-50 dark:bg-pink-900/20 rounded-xl p-3 mt-3">
                      <div className="flex items-center justify-center gap-2">
                        <FaHandsHelping className="text-pink-500" />
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          Every contribution helps us create better content
                        </p>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="mb-4">
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        required
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-sm font-medium transition-colors whitespace-nowrap"
                      >
                        Subscribe
                      </button>
                    </div>
                  </form>

                  <div className="flex justify-center gap-3">
                    <a
                      href="https://wa.me/8801234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors"
                      aria-label="Contact on WhatsApp"
                    >
                      <FaWhatsapp />
                    </a>
                    <a
                      href="tel:+8801234567890"
                      className="p-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors"
                      aria-label="Call us"
                    >
                      <FaPhone />
                    </a>
                    <a
                      href="https://linkedin.com/in/yourprofile"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-full transition-colors"
                      aria-label="Connect on LinkedIn"
                    >
                      <FaLinkedin />
                    </a>
                    <a
                      href="mailto:contact@blogplatform.com"
                      className="p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
                      aria-label="Send us an email"
                    >
                      <FaEnvelope />
                    </a>
                  </div>

                  <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-3 flex items-center justify-center gap-1">
                    <FaHeart className="text-xs text-pink-400" />
                    We'll never share your email
                    <FaHeart className="text-xs text-pink-400" />
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DonationPopup;