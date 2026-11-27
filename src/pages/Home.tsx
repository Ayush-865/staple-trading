import { motion } from 'motion/react';
import HeroSection from '@/components/sections/HeroSection';
import MarqueeStrip from '@/components/sections/MarqueeStrip';
import GapSection from '@/components/sections/GapSection';
import WhyStapleSection from '@/components/sections/WhyStapleSection';
import MentorsSection from '@/components/sections/MentorsSection';
import ReviewsSection from '@/components/sections/ReviewsSection';
import FAQSection from '@/components/sections/FAQSection';
import FinalCTA from '@/components/sections/FinalCTA';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <title>Staple Trading Academy · Learn the Market</title>
      <meta
        name="description"
        content="Staple Trading Academy in Vasai West offers an 8-week stock market course for beginners. NSE-certified trainers, live practice on Zerodha Kite."
      />
      <HeroSection />
      <MarqueeStrip />
      <GapSection />
      <WhyStapleSection />
      <MentorsSection />
      <ReviewsSection />
      <FAQSection />
      <FinalCTA />
    </motion.div>
  );
}
