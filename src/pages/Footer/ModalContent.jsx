import { FaShieldAlt, FaFileContract, FaCookie } from 'react-icons/fa';
import { Modal } from './Modal';

// Base Modal Content Class
class ModalContent {
  static Privacy = ({ isOpen, onClose }) => (
    <Modal isOpen={isOpen} onClose={onClose} title="Privacy Policy" icon={FaShieldAlt}>
      <div className="space-y-4 text-gray-600 text-sm">
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Information We Collect</h3>
          <p>We collect information you provide directly, including name, email, and usage data to improve your experience.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">How We Use Your Data</h3>
          <p>Your data helps us provide better services, send updates, and personalize your learning experience.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Data Security</h3>
          <p>We implement industry-standard security measures to protect your personal information.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Your Rights</h3>
          <p>You can access, update, or delete your data anytime. Contact us for any privacy concerns.</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <p className="text-xs text-gray-600">
            <strong>Contact:</strong> support@exploredev.com | Last updated: July 2026
          </p>
        </div>
      </div>
    </Modal>
  );

  static Terms = ({ isOpen, onClose }) => (
    <Modal isOpen={isOpen} onClose={onClose} title="Terms of Service" icon={FaFileContract}>
      <div className="space-y-4 text-gray-600 text-sm">
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Acceptance of Terms</h3>
          <p>By using ExploreDev, you agree to these terms. If you disagree, please don't use our services.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">User Accounts</h3>
          <p>You're responsible for your account security and all activities under your account.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">User Conduct</h3>
          <p>No harmful content, illegal activities, or disrupting others' experience on our platform.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Content Ownership</h3>
          <p>You own your content, but grant us license to display it on our platform.</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <p className="text-xs text-gray-600">
            <strong>Questions?</strong> support@exploredev.com | Last updated: July 2026
          </p>
        </div>
      </div>
    </Modal>
  );

  static Cookie = ({ isOpen, onClose }) => (
    <Modal isOpen={isOpen} onClose={onClose} title="Cookie Policy" icon={FaCookie}>
      <div className="space-y-4 text-gray-600 text-sm">
        <div>
          <h3 className="font-semibold text-gray-800 text-base">What Are Cookies</h3>
          <p>Small text files stored on your device to enhance your browsing experience.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Types of Cookies</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Essential:</strong> Required for basic functionality</li>
            <li><strong>Analytics:</strong> Help us understand usage patterns</li>
            <li><strong>Functional:</strong> Remember your preferences</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Managing Cookies</h3>
          <p>You can control cookies through your browser settings. Disabling may affect functionality.</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Third-Party Cookies</h3>
          <p>We use Google Analytics and social media plugins that may set their own cookies.</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <p className="text-xs text-gray-600">
            <strong>Questions?</strong> support@exploredev.com | Last updated: July 2026
          </p>
        </div>
      </div>
    </Modal>
  );
}

export default ModalContent;