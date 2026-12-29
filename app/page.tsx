import { MotionConfig } from 'motion/react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ManifestoSection from '@/components/ManifestoSection';
import StackSection from '@/components/StackSection';
import ExperienceSection from '@/components/ExperienceSection';
import WorkSection from '@/components/WorkSection';
import EducationContactSection from '@/components/EducationContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="top" className="flex-1">
          <HeroSection />
          <ManifestoSection />
          <StackSection />
          <ExperienceSection />
          <WorkSection />
          <EducationContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
