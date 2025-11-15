"use client";


import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import PhoneDemo from '../components/PhoneDemo';
import TextSection from '../components/TextSection';
import ChatDemo from '../components/ChatDemo';
import Superpowers from '../components/Superpowers';
import DecompressSection from '../components/DecompressSection';
import LogicSection from '../components/LogicSection';
import Testimonials from '../components/Testimonials';
import MentalOSSection from '../components/MentalOSSection';
import PricingSection from '../components/PricingSection';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

/**
 * This is the main homepage for your website.
 * It imports and arranges all the components you've built
 * into a single, seamless landing page.
 */
export default function Home() {
  return (
    <main>
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Colorful Text Section */}
      <TextSection />

      {/* Social Proof Stats */}
      <Stats />

      {/* First Feature: Phone Demo */}
      <PhoneDemo />

      {/* Second Feature: Chat Demo */}
      <ChatDemo />

      {/* "Superpowers" Feature Grid */}
      <Superpowers />

      {/* Philosophy: Decompress Section */}
      <DecompressSection />

      {/* Philosophy: Logic Section */}
      <LogicSection />

      {/* "Mental OS" Vision Statement */}
      <MentalOSSection />

      {/* Social Proof: Testimonials */}
      <Testimonials />

      {/* Call to Action: Pricing */}
      <PricingSection />

      {/* Frequently Asked Questions */}
      <FAQ />

      {/* Footer */}
      <Footer />
    </main>
  );
}