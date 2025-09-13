"use client";
import DescriptionSection from "@/sections/DescriptionSection/DescriptionSection";
import HeroSection from "@/sections/HeroSection/HeroSection";
import NavMenu from "@/sections/NavMenu/NavMenu";
import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import Monologue from "@/sections/Monologue/Monologue";
import WorksSection from "@/sections/WorksSection/WorksSection";

const page = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <div>
      <HeroSection />
      <DescriptionSection />
      <Monologue />
      <WorksSection />
      <div className="h-[100dvh] w-[100dvw] -mt-[75vh] relative z-100 opacity-100 bg-[#000000]"></div>
      <div className="h-[100dvh] w-[100dvw] relative z-100 opacity-100 bg-[#a63f3f]"></div>
    </div>
  );
};

export default page;
