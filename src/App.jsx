import About from "./components/About";
import Contact from "./components/Contact";
import FacebookSection from "./components/FacebookSection";
import Footer from "./components/Footer";
import FounderInfo from "./components/FounderInfo";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Location from "./components/Location";
import MobileActionBar from "./components/MobileActionBar";
import QuickInfoBar from "./components/QuickInfoBar";
import StriversClub from "./components/StriversClub";
import TempleHours from "./components/TempleHours";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <main>
        <Hero />
        <QuickInfoBar />
        <About />
        <FounderInfo />
        <TempleHours />
        <StriversClub />
        <Location />
        <Contact />
        <FacebookSection />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
