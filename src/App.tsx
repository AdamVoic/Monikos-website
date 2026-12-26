import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ShowGroomingSection } from './components/ShowGroomingSection';
import { BreedCareSection } from './components/BreedCareSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseAndProcessSection } from './components/WhyChooseAndProcessSection';
import { BookingSection } from './components/BookingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedBreed, setPreselectedBreed] = useState<string | undefined>(undefined);

  const scrollToBooking = useCallback(() => {
    const element = document.getElementById('registracija');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectBreedForBooking = useCallback(
    (breedName: string, recommendedService: string) => {
      setPreselectedBreed(breedName);
      setPreselectedService(recommendedService);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleDiscussShowGrooming = useCallback(() => {
    setPreselectedService('Paruošimas parodoms');
    scrollToBooking();
  }, [scrollToBooking]);

  return (
    <div className="min-h-screen bg-ivory text-charcoal pb-14 md:pb-0">
      <a
        href="#turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-sm focus:bg-burgundy focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
      >
        Pereiti prie turinio
      </a>

      <Header />

      <main id="turinys">
        <Hero />
        <ServicesSection onSelectForBooking={handleSelectServiceForBooking} />
        <AboutSection />
        <ShowGroomingSection onDiscussShowGrooming={handleDiscussShowGrooming} />
        <BreedCareSection onSelectBreedService={handleSelectBreedForBooking} />
        <GallerySection />
        <WhyChooseAndProcessSection />
        <BookingSection
          preselectedService={preselectedService}
          preselectedBreed={preselectedBreed}
        />
        <ReviewsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
