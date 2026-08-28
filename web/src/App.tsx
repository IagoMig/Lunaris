import { useSmoothScroll } from './hooks/useSmoothScroll';
import { CustomCursor } from './components/UI/CustomCursor';
import { GlobalMoon } from './components/UI/GlobalMoon';
import { CinematicEffects } from './components/UI/CinematicEffects';
import { Hero } from './components/Hero/Hero';
import { Partners } from './components/Partners/Partners';
import { System } from './components/System/System';
import { Features } from './components/Features/Features';
import { Metrics } from './components/Metrics/Metrics';
import { CTA } from './components/CTA/CTA';
import { Footer } from './components/Footer/Footer';

function App() {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-transparent text-foreground selection:bg-foreground/20 selection:text-foreground">
      <CustomCursor />
      <CinematicEffects />
      <GlobalMoon />
      
      <main>
        <Hero />
        <Partners />
        <System />
        <Features />
        <Metrics />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
