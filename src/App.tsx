/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import SmileGallery from "./components/SmileGallery";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Facilities from "./components/Facilities";
import BookingForm from "./components/BookingForm";
import EmergencyBanner from "./components/EmergencyBanner";
import FAQ from "./components/FAQ";
import Location from "./components/Location";
import Footer from "./components/Footer";
import LiveSupportChat from "./components/LiveSupportChat";

export default function App() {
  return (
    <div className="bg-brand-bg min-h-screen text-slate-800 antialiased overflow-x-hidden selection:bg-sky-500/10 selection:text-brand-primary">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <WhyChooseUs />
      <SmileGallery />
      <Team />
      <Testimonials />
      <Facilities />
      <BookingForm />
      <EmergencyBanner />
      <FAQ />
      <Location />
      <Footer />
      <LiveSupportChat />
    </div>
  );
}

