import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { RoleSection } from '../components/landing/RoleSection';
import { ShowcaseSection } from '../components/landing/ShowcaseSection';
import { EcosystemSection } from '../components/landing/EcosystemSection';
import { CampusSection } from '../components/landing/CampusSection';
import { WorkflowSection } from '../components/landing/WorkflowSection';
import { FAQSection } from '../components/landing/FAQSection';
import { CtaSection } from '../components/landing/CtaSection';
import ContactSection from '../components/landing/ContactSection';

export const LandingPage: React.FC = () => (
  <div className="min-h-screen bg-[#F7F8FC] text-[#15172B] font-sans overflow-x-hidden selection:bg-indigo-500/20 selection:text-indigo-900">
    <HeroSection />
    <RoleSection />
    <ShowcaseSection />
    <EcosystemSection />
    <CampusSection />
    <WorkflowSection />
    <FAQSection />
    <CtaSection />
    <ContactSection />
  </div>
);
