"use client";

import { useCallback, useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";
import { Preloader } from "@/components/ui/Preloader";
import { Cursor } from "@/components/ui/Cursor";
import { Spotlight } from "@/components/ui/Spotlight";
import { CustomScrollbar } from "@/components/ui/CustomScrollbar";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { PromoVideo } from "@/components/sections/PromoVideo";
import { About } from "@/components/sections/About";
import { Stages } from "@/components/sections/Stages";
import { Sdgs } from "@/components/sections/Sdgs";
import { JourneySection } from "@/components/sections/JourneySection";
import { Nationals } from "@/components/sections/Nationals";
import { Prizes } from "@/components/sections/Prizes";
import { Team } from "@/components/sections/Team";
import { Handbook } from "@/components/sections/Handbook";
import { Partners } from "@/components/sections/Partners";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export function LandingClient() {
  const [heroReady, setHeroReady] = useState(false);
  const lenisRef = useLenis(heroReady);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
    ensureGsapRegistered();
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh, refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <>
      <Preloader onComplete={handleLoaderComplete} />
      <Spotlight />
      <CustomScrollbar lenisRef={lenisRef} />
      <Cursor />
      <Navbar ready={heroReady} />
      <main id="main-content">
        <Hero ready={heroReady} />
        <PromoVideo />
        <About />
        <Stages />
        <Sdgs />
        <JourneySection lenisRef={lenisRef} />
        <Nationals />
        <Prizes />
        <Team />
        <Handbook />
        <Partners />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
