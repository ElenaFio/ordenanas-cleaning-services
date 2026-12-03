/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { InfoModal } from './components/InfoModal';
import { REFINED_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { LanguageProvider } from './context/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ThankYouView } from './pages/ThankYouView';
import { ContactSubmission, InfoModalTopic, PageRoute } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('San Francisco');
  const [lastSubmission, setLastSubmission] =
    useState<ContactSubmission | null>(null);
  const [modalTopic, setModalTopic] = useState<InfoModalTopic>(null);

  const navigateTo = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceId: string) => {
      setSelectedService(serviceId);
      navigateTo('contact');
    },
    [navigateTo]
  );

  const handleSelectCity = useCallback(
    (cityName: string) => {
      setSelectedCity(cityName);
      navigateTo('contact');
    },
    [navigateTo]
  );

  const handleSubmitSuccess = useCallback(
    (submission: ContactSubmission) => {
      setLastSubmission(submission);
      navigateTo('thank-you');
    },
    [navigateTo]
  );

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-white text-[#1F3548]">
          <Navbar currentPage={currentPage} onNavigate={navigateTo} />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: REFINED_EASE }}
              >
                {currentPage === 'home' && (
                  <HomePage
                    onNavigate={navigateTo}
                    onSelectServiceForQuote={handleSelectServiceForQuote}
                    onOpenModal={setModalTopic}
                  />
                )}

                {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

                {currentPage === 'services' && (
                  <ServicesPage
                    onNavigate={navigateTo}
                    onSelectServiceForQuote={handleSelectServiceForQuote}
                  />
                )}

                {currentPage === 'contact' && (
                  <ContactPage
                    initialService={selectedService}
                    initialCity={selectedCity}
                    onNavigate={navigateTo}
                    onSubmitSuccess={handleSubmitSuccess}
                  />
                )}

                {currentPage === 'thank-you' && (
                  <ThankYouView
                    submission={lastSubmission}
                    onBackHome={() => navigateTo('home')}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer
            onNavigate={navigateTo}
            onSelectCity={handleSelectCity}
            onOpenModal={setModalTopic}
          />

          <InfoModal
            topic={modalTopic}
            onClose={() => setModalTopic(null)}
            onRequestQuote={() => navigateTo('contact')}
          />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
