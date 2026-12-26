"use client";

import { MotionConfig } from "motion/react";
import ExperienceSection from "@/components/experience/ExperienceSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import Footer from "@/components/footer/Footer";
import HomeSection from "@/components/home/HomeSection";
import ContactSection from "@/components/contact/ContactSection";
import StackSection from "@/components/Stack/StackSection";
import { Navbar } from "@/components/navbar";
import ChatWidget from "@/components/chat/ChatWidget";
import HeroGraph from "@/components/home/HeroGraph";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-text">
        <HeroGraph />
        <Navbar />

        <main>
          <HomeSection />
          <ProjectsSection />
          <ExperienceSection />
          <StackSection />
          <ContactSection />
        </main>

        <Footer />

        <ChatWidget />
      </div>
    </MotionConfig>
  );
}

export default App;
