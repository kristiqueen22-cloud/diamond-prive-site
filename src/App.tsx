import { BespokeProcessSection } from './components/BespokeProcessSection';
import { CollectionSection } from './components/CollectionSection';
import { ConciergeSection } from './components/ConciergeSection';
import { CraftAndCertSection } from './components/CraftAndCertSection';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Diamond4CSection } from './components/Diamond4CSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SpotlightMotionSection } from './components/SpotlightMotionSection';
import { useSiteMotion } from './hooks/useSiteMotion';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  useSiteMotion();

  return (
    <div className="min-h-screen">
      <CursorSpotlight />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <CollectionSection />
        <Diamond4CSection />
        <SpotlightMotionSection />
        <BespokeProcessSection />
        <CraftAndCertSection />
        <FaqSection />
        <ConciergeSection />
      </main>
      <Footer />
    </div>
  );
}
