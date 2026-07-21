import { useState, useMemo, useCallback } from 'react';
import ModalContent from './ModalContent';
import FooterData from './footerData';
import {
  Brand,
  QuickLinks,
  LegalLinks,
  Contact,
  BottomBar,
} from './FooterComponents';

const hideScrollbarStyles = `
  ::-webkit-scrollbar {
    display: none;
  }
  * {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

const Footer = () => {
  const [activeModal, setActiveModal] = useState(null);

  const mainLinks = useMemo(() => FooterData.getMainLinks(), []);
  const legalLinks = useMemo(() => FooterData.getLegalLinks(), []);
  const socialLinks = useMemo(() => FooterData.getSocialLinks(), []);
  const contactInfo = useMemo(() => FooterData.getContactInfo(), []);



  const handleOpenModal = useCallback((modal) => {
    setActiveModal(modal);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <style>{hideScrollbarStyles}</style>

      <ModalContent.Privacy isOpen={activeModal === 'privacy'} onClose={handleCloseModal} />
      <ModalContent.Terms isOpen={activeModal === 'terms'} onClose={handleCloseModal} />
      <ModalContent.Cookie isOpen={activeModal === 'cookie'} onClose={handleCloseModal} />

      <footer className="relative border-t border-amber-200/30 bg-linear-to-br from-amber-50 via-orange-50 to-rose-50">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 size-125 bg-amber-300/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 size-125 bg-rose-300/10 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            <Brand socialLinks={socialLinks} />
            <QuickLinks links={mainLinks} />
            <LegalLinks links={legalLinks} onOpenModal={handleOpenModal} />
            <Contact
              contactInfo={contactInfo}
            />
          </div>

          <div className="my-10 h-px bg-linear-to-r from-transparent via-amber-300/50 to-transparent" />

          <BottomBar onOpenModal={handleOpenModal} onScrollTop={handleScrollTop} />
        </div>
      </footer>
    </>
  );
};

export default Footer;