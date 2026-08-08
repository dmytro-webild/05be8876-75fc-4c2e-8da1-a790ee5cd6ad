// Created by add_section_from_catalog (HeroBillboardScroll).

import React from 'react';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroBillboardScroll
        textAnimation="fade-blur"
        imageSrc="https://picsum.photos/seed/1326987692/1200/800"
        title="Websites Built Specifically For HVAC."
        description="High-performance websites designed specifically for HVAC companies to build trust and generate more calls."
        primaryButton={{"href":"mailto:slatestuido@gmail.com","text":"Email Us"}}
        secondaryButton={{"href":"#work","text":"Details"}}
        tag="HVAC WEB DESIGN"
      />
    </div>
  );
}
