import { SplitText, ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import { useWelcomeStore } from "../stores/welcomeStore";
import WelcomeModal from "./WelcomeModal";

const Hero = () => {
  const videoRef = useRef();
  const { showModal, handleCloseModal } = useWelcomeStore();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  // Main GSAP animations - run once on mount
  useGSAP(() => {
    const heroSection = document.querySelector("#hero");
    if (!heroSection) return;

    let heroSplit = null;
    let paragraphSplits = [];
    let roleSplit = null;
    let descriptionSplit = null;
    let parallaxTimeline = null;
    let videoTimeline = null;

    // Title animation
    const titleEl = heroSection.querySelector(".title");
    if (titleEl) {
      heroSplit = new SplitText(titleEl, {
        type: "chars words",
      });

      if (heroSplit.chars && heroSplit.chars.length > 0) {
        heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

        gsap.from(heroSplit.chars, {
          yPercent: 100,
          duration: 1.8,
          ease: "expo.out",
          stagger: 0.06,
        });
      }
    }

    // Role animation - word by word with scale and rotation
    const roleEl = heroSection.querySelector(".role");
    if (roleEl) {
      roleSplit = new SplitText(roleEl, {
        type: "words",
      });

      if (roleSplit.words && roleSplit.words.length > 0) {
        gsap.set(roleSplit.words, {
          opacity: 0,
          scale: 0.5,
          rotationX: -90,
        });

        gsap.to(roleSplit.words, {
          opacity: 1,
          scale: 1,
          rotationX: 0,
          duration: 1.2,
          ease: "back.out(1.7)",
          stagger: {
            amount: 0.8,
            from: "start",
          },
          delay: 0.8,
        });
      }
    }

    // Description animation - word by word with wave effect
    const descriptionEl = heroSection.querySelector(".description");
    if (descriptionEl) {
      descriptionSplit = new SplitText(descriptionEl, {
        type: "words",
      });

      if (descriptionSplit.words && descriptionSplit.words.length > 0) {
        gsap.set(descriptionSplit.words, {
          opacity: 0,
          y: 50,
          rotationY: 90,
        });

        gsap.to(descriptionSplit.words, {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 1.5,
          ease: "power3.out",
          stagger: {
            amount: 1.5,
            from: "start",
          },
          delay: 1.5,
        });
      }
    }

    // Subtitle animations
    const subtitleEls = heroSection.querySelectorAll(".subtitle");
    subtitleEls.forEach((subtitleEl) => {
      if (subtitleEl) {
        const paragraphSplit = new SplitText(subtitleEl, {
          type: "lines",
        });
        paragraphSplits.push(paragraphSplit);

        if (paragraphSplit.lines && paragraphSplit.lines.length > 0) {
          gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: "expo.out",
            stagger: 0.06,
            delay: subtitleEl.closest('.view-experiences') ? 1 : 0.5,
          });
        }
      }
    });

    // Simple fade in animation for hero content
    const heroContent = heroSection.querySelector(".hero-content");
    if (heroContent) {
      gsap.from(heroContent, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power2.out",
      });
    }

    // Video scrubbing with scroll - plays forward/backward based on scroll direction
    if (videoRef.current) {
      let resizeCleanup = null;

      const handleVideoLoad = () => {
        if (!videoRef.current || !videoRef.current.duration) return;

        // Set video to start at beginning
        videoRef.current.currentTime = 0;

        // Function to calculate scroll end point
        const getScrollEnd = () => {
          const scrollHeight = document.documentElement.scrollHeight;
          const viewportHeight = window.innerHeight;
          return scrollHeight - viewportHeight;
        };

        // Create ScrollTrigger that scrubs video based on scroll position
        const scrollTrigger = ScrollTrigger.create({
          trigger: document.body,
          start: "top top",
          end: () => `+=${getScrollEnd()}`,
          scrub: 1, // Smooth scrubbing with 1 second lag
          onUpdate: (self) => {
            if (videoRef.current && videoRef.current.duration) {
              // Map scroll progress (0-1) to video time (0 to duration)
              const progress = Math.max(0, Math.min(1, self.progress));
              const targetTime = progress * videoRef.current.duration;
              
              // Only update if change is significant to avoid jitter
              if (Math.abs(videoRef.current.currentTime - targetTime) > 0.1) {
                videoRef.current.currentTime = targetTime;
              }
            }
          },
          invalidateOnRefresh: true,
          id: "video-scrub",
        });

        // Store reference for cleanup
        videoTimeline = { scrollTrigger };

        // Refresh on window resize to recalculate scroll height
        const handleResize = () => {
          scrollTrigger.refresh();
        };
        window.addEventListener("resize", handleResize);
        
        resizeCleanup = () => {
          window.removeEventListener("resize", handleResize);
        };

        // Initial refresh after a short delay to ensure layout is complete
        setTimeout(() => {
          scrollTrigger.refresh();
        }, 500);
      };

      if (videoRef.current.readyState >= 2) {
        handleVideoLoad();
      } else {
        videoRef.current.addEventListener("loadedmetadata", handleVideoLoad, {
          once: true,
        });
        videoRef.current.load();
      }

      // Return cleanup that includes resize handler
      return () => {
        if (resizeCleanup) resizeCleanup();
      };
    }

    // Cleanup function
    return () => {
      // Kill ScrollTriggers
      if (parallaxTimeline) parallaxTimeline.scrollTrigger?.kill();
      if (videoTimeline?.scrollTrigger) {
        videoTimeline.scrollTrigger.kill();
      }
      
      // Revert SplitText
      if (heroSplit) heroSplit.revert();
      if (roleSplit) roleSplit.revert();
      if (descriptionSplit) descriptionSplit.revert();
      paragraphSplits.forEach(split => split.revert());
    };
  }, [isMobile]);


  return (
    <>
      <WelcomeModal
        isOpen={showModal}
        onClose={handleCloseModal}
      />
      <div className="site-video-background">
        <video
          ref={videoRef}
          src="/videos/output.mp4"
          playsInline
          preload="auto"
          muted
        />
      </div>
      <section id="hero">
        <div className="hero-content">
          <h1 className="title">Alireza Karbalaei</h1>
          <div className="hero-body">
            <p className="role">Senior Frontend Developer</p>
            <p className="description">
              Where pixels meet purpose, and code becomes canvas. Crafting digital experiences 
              that breathe, respond, and remember—turning complex logic into intuitive moments 
              that feel effortless.
            </p>
            <a href="#experiences" className="cta-link">View Experiences</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
