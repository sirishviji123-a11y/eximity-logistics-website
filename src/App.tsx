import { useCallback, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Industries from '@/components/Industries';
import WhyChooseUs from '@/components/WhyChooseUs';
import Tracking from '@/components/Tracking';
import Quote from '@/components/Quote';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  const [pendingTrackingId, setPendingTrackingId] = useState<string | null>(null);

  const handleTrackFromHero = useCallback((trackingId: string) => {
    setPendingTrackingId(trackingId);
    requestAnimationFrame(() => {
      document.getElementById('tracking')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const handleTrackingConsumed = useCallback(() => setPendingTrackingId(null), []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero onTrack={handleTrackFromHero} />
        <About />
        <Services />
        <Industries />
        <WhyChooseUs />
        <Tracking pendingTrackingId={pendingTrackingId} onConsumed={handleTrackingConsumed} />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
