import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experiences from "./components/Experiences";
import About from "./components/About";
import Art from "./components/Art";
import Contact from "./components/Contact";
import DownloadResume from "./components/DownloadResume";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  useEffect(() => {
    // Refresh ScrollTrigger on window resize and orientation change
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    // Debounce resize for better performance
    let resizeTimer;
    const debouncedResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("resize", debouncedResize);
    window.addEventListener("orientationchange", handleResize);

    // Initial refresh after a short delay to ensure DOM is ready
    const initialRefresh = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      window.removeEventListener("resize", debouncedResize);
      window.removeEventListener("orientationchange", handleResize);
      clearTimeout(resizeTimer);
      clearTimeout(initialRefresh);
    };
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <Experiences />
      <About />
      <Art />
      <Contact />
      <DownloadResume />
    </main>
  );
};

export default App;
