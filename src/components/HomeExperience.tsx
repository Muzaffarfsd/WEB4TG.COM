'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { useStudio } from '@/lib/studio-context';
import { HeroSection } from './sections/HeroSection';
import { ManifestoSection } from './sections/ManifestoSection';
import { ShowcaseGridSection } from './sections/ShowcaseGridSection';
import { LiveStageSection } from './sections/LiveStageSection';
import { SpecReceiptSection } from './sections/SpecReceiptSection';
import { FinaleSection } from './sections/FinaleSection';

export function HomeExperience() {
  const { scrollVelocityRef, scrollProgressRef } = useStudio();
  const [activeStageSlug, setActiveStageSlug] = useState('muraka-fashion');

  // Lenis buttery smooth scroll + velocity tracking
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.4,
      autoRaf: true,
    });

    lenis.on('scroll', (e: { velocity?: number; progress?: number }) => {
      scrollVelocityRef.current = e.velocity ?? 0;
      scrollProgressRef.current = e.progress ?? 0;
    });

    return () => lenis.destroy();
  }, [scrollVelocityRef, scrollProgressRef]);

  const jumpToStageWithSlug = (slug?: string) => {
    if (slug) setActiveStageSlug(slug);
    const el = document.getElementById('stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main id="main-content" className="relative z-10 w-full">
      <HeroSection onQuickDemo={() => jumpToStageWithSlug()} />
      <ManifestoSection />
      <ShowcaseGridSection onSelectForStage={(slug) => jumpToStageWithSlug(slug)} />
      <LiveStageSection
        activeSlug={activeStageSlug}
        onChangeSlug={(slug) => setActiveStageSlug(slug)}
      />
      <SpecReceiptSection />
      <FinaleSection />
    </main>
  );
}
