import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Gallery from "@/pages/Gallery";
import Home from "@/pages/Home";
import LightingDecor from "@/pages/LightingDecor";
import NotFound from "@/pages/NotFound";
import Packages from "@/pages/Packages";
import Services from "@/pages/Services";
import Testimonials from "@/pages/Testimonials";
import WeddingStages from "@/pages/WeddingStages";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/wedding-stages" element={<WeddingStages />} />
          <Route path="/lighting-decor" element={<LightingDecor />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <ScrollToTop />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <AnimatedRoutes />
        </main>
        <Footer />
      </HashRouter>
    </MotionConfig>
  );
}
