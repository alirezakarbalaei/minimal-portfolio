import { SplitText } from "gsap/all";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import { useMusicStore } from "../stores/musicStore";
import MusicPermissionModal from "./MusicPermissionModal";

const Hero = () => {
  const videoRef = useRef();
  const audioRef = useRef(null);
  const { musicEnabled, showModal, handleAllowMusic, handleDenyMusic } =
    useMusicStore();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  // Main GSAP animations - run once on mount
  useGSAP(() => {
    const heroSection = document.querySelector("#hero");
    if (!heroSection) return;

    let heroSplit = null;
    let paragraphSplits = [];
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

    // Video opacity fade on scroll
    if (videoRef.current) {
      const videoContainer = heroSection.querySelector(".video-container");
      if (videoContainer) {
        videoTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
            id: "hero-video",
          },
        });

        videoTimeline.to(videoContainer, {
          opacity: 0,
          ease: "none",
        });
      }
    }

    // Cleanup function
    return () => {
      // Kill ScrollTriggers
      if (parallaxTimeline) parallaxTimeline.scrollTrigger?.kill();
      if (videoTimeline) videoTimeline.scrollTrigger?.kill();
      
      // Revert SplitText
      if (heroSplit) heroSplit.revert();
      paragraphSplits.forEach(split => split.revert());
    };
  }, [isMobile]);

  // Audio scroll trigger setup - separate hook that runs when musicEnabled changes
  useGSAP(() => {
    if (!musicEnabled || !audioRef.current) {
      // Pause and reset audio if disabled
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      return;
    }

    const audio = audioRef.current;
    let heroScrollTrigger = null;
    let videoScrollTrigger = null;

    // Set initial volume
    audio.volume = 0.3;

    // Wait for audio to be ready
    const setupAudioTriggers = () => {
      if (!audioRef.current || !musicEnabled) return;

      // Kill existing triggers if any
      if (heroScrollTrigger) heroScrollTrigger.scrollTrigger?.kill();
      if (videoScrollTrigger) videoScrollTrigger.scrollTrigger?.kill();

      // Create scroll trigger for audio in hero section
      heroScrollTrigger = gsap.to(audio, {
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
          id: "audio-hero",
          onUpdate: (self) => {
            if (musicEnabled && audio.readyState >= 2) {
              // Calculate volume based on scroll progress
              const progress = self.progress;
              audio.volume = Math.max(0, Math.min(0.5, progress * 0.5));

              // Play/pause based on scroll position
              if (progress > 0.1 && audio.paused) {
                audio.play().catch((err) => {
                  console.warn("Audio play failed:", err);
                });
              } else if (progress <= 0.05 && !audio.paused) {
                audio.pause();
              }
            }
          },
        },
      });

      // Also sync with video scroll section (use hero as trigger since video is fixed)
      videoScrollTrigger = gsap.to(audio, {
        scrollTrigger: {
          trigger: "#hero",
          start: isMobile ? "top 50%" : "center 60%",
          end: "max",
          scrub: true,
          id: "audio-video",
          onUpdate: (self) => {
            if (musicEnabled && audio.readyState >= 2) {
              const progress = self.progress;
              // Maintain volume during video section
              audio.volume = 0.4;

              if (progress > 0 && audio.paused) {
                audio.play().catch((err) => {
                  console.warn("Audio play failed:", err);
                });
              }
            }
          },
        },
      });
    };

    // Check if audio is already loaded
    if (audio.readyState >= 2) {
      setupAudioTriggers();
    } else {
      // Wait for audio to load
      const onCanPlay = () => {
        if (musicEnabled && audioRef.current) {
          setupAudioTriggers();
        }
      };
      audio.addEventListener("canplay", onCanPlay, { once: true });
      audio.load();
    }

    // Cleanup function
    return () => {
      heroScrollTrigger?.scrollTrigger?.kill();
      videoScrollTrigger?.scrollTrigger?.kill();
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [musicEnabled, isMobile]);

  return (
    <>
      <MusicPermissionModal
        isOpen={showModal}
        onAllow={handleAllowMusic}
        onDeny={handleDenyMusic}
      />
      <audio
        ref={audioRef}
        src="/sounds/intro-beat.mp3"
        preload="none"
        loop
        crossOrigin="anonymous"
        style={{ display: "none" }}
      />
      <section id="hero">
        <div className="video-container">
          <video
            ref={videoRef}
            src="/videos/output.mp4"
            playsInline
            preload="auto"
            muted
            loop
          />
        </div>
        <div className="hero-content">
          <h1 className="title">Alireza Karbalaei</h1>
          <div className="hero-body">
            <p className="role">Senior Frontend Developer</p>
            <p className="description">
              Polished UX, first-impression interactions, emotion-driven design. 
              Strong fetch architecture, smooth CRUD flows, optimistic updates, 
              caching, and state orchestration.
            </p>
            <a href="#experiences" className="cta-link">View Experiences</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
