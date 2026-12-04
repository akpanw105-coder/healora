"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { DoctorsSection } from "@/components/DoctorsSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";
import { PatientAssistant } from "@/components/PatientAssistant";

export default function Home() {
  const [preselectedService, setPreselectedService] = useState<string>("");
  const [preselectedDoctor, setPreselectedDoctor] = useState<string>("");

  const handleSelectService = (service: string) => {
    setPreselectedService(service);
  };

  const handleSelectDoctor = (doctorOption: string, service: string) => {
    setPreselectedDoctor(doctorOption);
    setPreselectedService(service);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseSection />
        <DoctorsSection onSelectDoctor={handleSelectDoctor} />
        <AppointmentSection
          preselectedService={preselectedService}
          preselectedDoctor={preselectedDoctor}
        />
        <HowItWorksSection />
        <FaqSection />
        <ContactFooterSection />
      </main>
      <PatientAssistant />
    </div>
  );
}
