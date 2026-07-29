'use client';

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HeroMockup from './components/HeroMockup';
import Integrations from './components/Integrations';
import BentoGrid from './components/BentoGrid';
import Playground from './components/Playground';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Toast from './components/common/Toast';

export default function Home() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <Header onToast={showToast} />
      <Hero />
      <HeroMockup onToast={showToast} />
      <Integrations onToast={showToast} />
      <BentoGrid />
      <Playground onToast={showToast} />
      <HowItWorks />
      <Pricing onToast={showToast} />
      <Testimonials />
      <Footer onToast={showToast} />

      <Toast message={toastMessage} />
    </main>
  );
}
