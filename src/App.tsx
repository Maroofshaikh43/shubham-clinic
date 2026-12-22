import { AppointmentForm } from './components/AppointmentForm';
import { DoctorSection } from './components/DoctorSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { Services } from './components/Services';
import { StickyWhatsApp } from './components/StickyWhatsApp';
import { TrustAndReviews } from './components/TrustAndReviews';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#102a2a]">
      <Header />
      <main>
        <Hero />
        <Services />
        <DoctorSection />
        <TrustAndReviews />
        <AppointmentForm />
        <LocationSection />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
