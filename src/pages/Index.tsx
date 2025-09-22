import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AwfisInfo } from "@/components/AwfisInfo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <AwfisInfo />
      </main>
    </div>
  );
};

export default Index;
