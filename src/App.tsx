import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

export default function App() {
  return (
    <div className="font-sans bg-base text-ink min-h-screen flex flex-col pb-24 md:pb-0">
      <Navbar />
      <main className="flex-grow flex flex-col gap-8 md:gap-16">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
