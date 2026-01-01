import React from 'react';
import { Box } from '@chakra-ui/react';
import {
  Navigation,
  Hero,
  Features,
  HowItWorks,
  Pricing,
  FAQ,
  ContactForm,
  CTA,
  Footer,
} from '../components';
import { useSmoothScroll } from '../hooks';

const HomePage: React.FC = () => {
  const { scrollToElement } = useSmoothScroll();

  return (
    <Box  w="100%" px={0} py={0}>
      {/* Navigation Bar */}
      <Navigation onNavigate={scrollToElement} />

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <Features />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Pricing Section */}
      <Pricing />

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Form Section */}
      <ContactForm />

      {/* CTA Section */}
      <CTA />

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default HomePage;
