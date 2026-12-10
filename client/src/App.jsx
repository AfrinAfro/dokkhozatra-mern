import { useState, useCallback, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import DifferenceSection from './components/DifferenceSection.jsx';
import CollaborationsMarquee from './components/CollaborationsMarquee.jsx';
import VisionImpactSection from './components/VisionImpactSection.jsx';
import HowItWorksSection from './components/HowItWorksSection.jsx';
import FocusAreasSection from './components/FocusAreasSection.jsx';
import StoriesSlider from './components/StoriesSlider.jsx';
import TeamSection from './components/TeamSection.jsx';
import FutureReadySection from './components/FutureReadySection.jsx';
import MomentsGallerySection from './components/MomentsGallerySection.jsx';
import FaqSection from './components/FaqSection.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import Footer from './components/Footer.jsx';
import InquiryModal from './components/InquiryModal.jsx';
import LightSectionBackdrop from './components/LightSectionBackdrop.jsx';

export default function App() {
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    tab: 'join',
  });

  const lightBandRef = useRef(null);

  const openModal = useCallback((tab = 'join') => {
    setModalConfig({ isOpen: true, tab });
  }, []);

  const closeModal = useCallback(() => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const changeModalTab = useCallback((tab) => {
    setModalConfig((prev) => ({ ...prev, tab }));
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#450512] text-[#FAF6F0]">
      <Navbar onOpenModal={openModal} />
      <main className="relative">
        {/* Dedicated Sticky Curtain Wrapper: Hero stays sticky ONLY while DifferenceSection rises over it */}
        <div className="relative bg-[#450512]">
          <Hero onOpenModal={openModal} />
          <DifferenceSection />
        </div>
        <div className="relative z-20">
          <CollaborationsMarquee />
          <VisionImpactSection />
          <HowItWorksSection />
          <FocusAreasSection onOpenModal={openModal} />
          <StoriesSlider />
          <TeamSection />
          <div
            ref={lightBandRef}
            className="relative overflow-x-clip bg-[#FDF8F6]"
          >
            <LightSectionBackdrop containerRef={lightBandRef} />
            <FutureReadySection onOpenModal={openModal} />
            <MomentsGallerySection />
            <FaqSection />
            <CtaBanner onOpenModal={openModal} />
          </div>
          <Footer onOpenModal={openModal} />
        </div>
      </main>
      <InquiryModal
        isOpen={modalConfig.isOpen}
        activeTab={modalConfig.tab}
        onClose={closeModal}
        onTabChange={changeModalTab}
      />
    </div>
  );
}
