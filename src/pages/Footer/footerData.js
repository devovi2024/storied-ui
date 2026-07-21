// src/components/Footer/footerData.js
import { 
  FaCode, 
  FaPuzzlePiece, 
  FaDatabase,
  FaNewspaper,
  FaShieldAlt,
  FaFileContract,
  FaCookie,
} from 'react-icons/fa';
import {
  FiGithub,
  FiTwitter,
  FiLinkedin,
  FiYoutube,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';

// Footer Data Class
class FooterData {
  static mainLinks = [
    { label: 'Home', href: '/' },
    { label: 'Code Editor', href: '/code/editor', icon: FaCode },
    { label: 'Blog', href: '/posts', icon: FaNewspaper },
    { label: 'Resources', href: '/books', icon: FaDatabase },
    { label: 'Quiz', href: '/quizzes', icon: FaPuzzlePiece },
    { label: 'About', href: '/about' },
  ];

  static legalLinks = [
    { label: 'Privacy Policy', icon: FaShieldAlt, modal: 'privacy' },
    { label: 'Terms of Service', icon: FaFileContract, modal: 'terms' },
    { label: 'Cookie Policy', icon: FaCookie, modal: 'cookie' },
  ];

  static socialLinks = [
    { icon: FiGithub, label: 'GitHub', color: 'hover:text-gray-700', url: 'https://github.com' },
    { icon: FiTwitter, label: 'Twitter', color: 'hover:text-amber-400', url: 'https://twitter.com' },
    { icon: FiLinkedin, label: 'LinkedIn', color: 'hover:text-orange-500', url: 'https://linkedin.com' },
    { icon: FiYoutube, label: 'YouTube', color: 'hover:text-rose-500', url: 'https://youtube.com' },
    { icon: FiInstagram, label: 'Instagram', color: 'hover:text-rose-400', url: 'https://instagram.com' },
  ];

  static contactInfo = [
    { icon: FiMail, text: 'support@exploredev.com', href: 'mailto:support@exploredev.com' },
    { icon: FiPhone, text: '+880 1234-567890', href: 'tel:+8801234567890' },
    { icon: FiMapPin, text: 'Dhaka, Bangladesh' },
  ];

  // Memoized getters for performance
  static getMainLinks = () => FooterData.mainLinks;
  static getLegalLinks = () => FooterData.legalLinks;
  static getSocialLinks = () => FooterData.socialLinks;
  static getContactInfo = () => FooterData.contactInfo;
}

export default FooterData;